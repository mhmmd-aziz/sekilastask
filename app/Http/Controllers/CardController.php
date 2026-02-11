<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\Step;
use App\Models\ActivityLog;
use App\Models\CardAssignment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class CardController extends Controller
{
    // SUBMIT PEKERJAAN (Employee)
    // SUBMIT PEKERJAAN (Employee)
    public function submit(Request $request, Card $card)
    {
        $user = Auth::user();

        // 1. Force Load Assignees untuk memastikan data Fresh
        $card->load(['assignees' => function($q) {
             $q->withPivot('status');
        }]);

        $isAssignee = false;
        
        // Cek apakah user ada di pivot (Exact Match)
        $pivotUser = $card->assignees->firstWhere('id', $user->id);

        if ($pivotUser) {
            $isAssignee = true;
            // Update status di pivot table
            $card->assignees()->updateExistingPivot($user->id, [
                'status' => 'submitted',
                'completed_at' => now()
            ]);
            
            // Refresh model local ini untuk logic selanjutnya
            $pivotUser->pivot->status = 'submitted';
        } 
        // Fallback check legacy assignee_id (jika pivot kosong/belum migrasi)
        elseif ($card->assignee_id == $user->id) {
            $isAssignee = true;
            $card->update(['status' => 'pending_approval']);
            return redirect()->back()->with('success', 'Pekerjaan diserahkan!');
        }

        if (!$isAssignee) {
             return response()->json(['message' => 'Unauthorized'], 403);
        }

        // 2. Cek apakah SEMUA assignee sudah submit?
        $allSubmitted = true;
        
        if ($card->assignees->count() > 0) {
            foreach ($card->assignees as $assignee) {
                // Kita cek status pivot. 
                // Note: $assignee yang kita loop adalah data sebelum update DB kalau tidak kita refresh,
                // tapi di atas kita sudah manual update property $pivotUser->pivot->status jadi aman.
                $status = ($assignee->id === $user->id) ? 'submitted' : $assignee->pivot->status;
                
                if ($status !== 'submitted' && $status !== 'approved') {
                    $allSubmitted = false;
                    break;
                }
            }
        }

        // 3. Update Status Kartu Utama
        if ($allSubmitted) {
            $card->update(['status' => 'pending_approval']);
            $msg = 'Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.';
        } else {
            // Pastikan status kartu TIDAK pending_approval jika belum semua selesai
            // Berguna jika sebelumnya "pending" lalu ada user baru ditambahkan (edge case)
            if ($card->status === 'pending_approval') {
                $card->update(['status' => 'in_progress']);
            }
            $msg = 'Pekerjaan Anda diserahkan. Menunggu rekan lain selesai.';
        }

        ActivityLog::create([
            'card_id' => $card->id,
            'user_id' => $user->id,
            'action' => 'submitted',
            'details' => json_encode(['msg' => $msg])
        ]);

        return redirect()->back()->with('success', $msg);
    }

    // BATALKAN SUBMIT (Employee)
    public function unsubmit(Request $request, Card $card)
    {
        $user = Auth::user();

        $card->load(['assignees' => function($q) {
             $q->withPivot('status');
        }]);

        $pivotUser = $card->assignees->firstWhere('id', $user->id);

        if (!$pivotUser) {
            if ($card->assignee_id == $user->id) {
                $card->update(['status' => 'in_progress']);
                return redirect()->back()->with('success', 'Status dibatalkan.');
            }
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Revert status ke in_progress
        $card->assignees()->updateExistingPivot($user->id, [
            'status' => 'in_progress',
            'completed_at' => null
        ]);

        // Revert card status jika sebelumnya pending
        if ($card->status === 'pending_approval') {
            $card->update(['status' => 'in_progress']);
        }

        ActivityLog::create([
            'card_id' => $card->id,
            'user_id' => $user->id,
            'action' => 'unsubmitted',
            'details' => json_encode(['msg' => 'Karyawan membatalkan submit pekerjaan.'])
        ]);

        return redirect()->back()->with('success', 'Status pekerjaan dikembalikan ke Working.');
    }
    // SIMPAN KARTU BARU
    // SIMPAN KARTU BARU
    public function store(Request $request)
    {
        $request->validate([
            'task_id' => 'required|exists:tasks,id',
            'step_id' => 'required|exists:steps,id',
            'title' => 'required|string|max:255',
            'due_date' => 'nullable|date',
        ]);

        DB::transaction(function () use ($request) {
            $step = Step::find($request->step_id);
            
            // 1. AUTO-ASSIGN ASSIGNEES
            $assigneeIds = [];
            
            // Cek apakah step punya multiple default assignees
            if ($step->defaultAssignees && $step->defaultAssignees->count() > 0) {
                $assigneeIds = $step->defaultAssignees->pluck('id')->toArray();
            } 
            // Fallback ke single default assignee (jika ada)
            elseif ($step->default_assignee_id) {
                $assigneeIds = [$step->default_assignee_id];
            }

            // Compatibility: Main PIC is the first one
            $mainAssignee = !empty($assigneeIds) ? $assigneeIds[0] : null;

            // 2. ASSIGN DEADLINE
            $finalDueDate = null;

            if ($request->filled('due_date')) {
                // Jika user input tanggal manual
                $finalDueDate = $request->due_date;
            } elseif ($step->default_days) {
                // Fallback: Hitung deadline berdasarkan default hari dari bagian/step
                $finalDueDate = now()->addDays($step->default_days);
            }

            $card = Card::create([
                'task_id' => $request->task_id,
                'step_id' => $request->step_id,
                'title' => $request->title,
                'assignee_id' => $mainAssignee,
                'due_date' => $finalDueDate,
                'description' => null,
                'ref_link' => null,
                'result_link' => null,
                'start_date' => now(), // Opsional: set start date saat dibuat
            ]);

            // Sync Multiple Assignees
            if (!empty($assigneeIds)) {
                $card->assignees()->sync($assigneeIds);
            }

            ActivityLog::create([
                'card_id' => $card->id,
                'user_id' => Auth::id(),
                'action' => 'created', 
                'details' => json_encode(['msg' => 'Membuat tugas baru'])
            ]);

            // NOTIFY ASSIGNEES
            foreach ($card->assignees as $assignee) {
                if ($assignee->id !== Auth::id()) {
                    $assignee->notify(new \App\Notifications\TaskAssigned($card, Auth::user()));
                }
            }

        });

        return redirect()->back()->with('success', 'Tugas berhasil dibuat.');
    }

    // UPDATE DATA (Link & Deskripsi)
    public function update(Request $request, Card $card)
    {
        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'notes' => 'nullable|string', // Hasil kerja teks (Pivot)
            'ref_link' => 'nullable|string',
            'result_link' => 'nullable|string',
            'assignee_ids' => 'nullable|array',     // Handle Array
            'assignee_ids.*' => 'exists:users,id',
            'start_date' => 'nullable|date',
            'due_date' => 'nullable|date',
        ]);

        // Handle Assignees Sync
        if ($request->has('assignee_ids')) {
            $ids = $request->assignee_ids ?? [];
            $card->assignees()->sync($ids);
            
            // Update Main PIC (Backward Compatibility)
            $data['assignee_id'] = !empty($ids) ? $ids[0] : null;
        }

        // Update Persistent Notes (History)
        if ($request->has('notes')) {
            $user = Auth::user();
            if ($request->filled('notes')) {
                \App\Models\CardNote::updateOrCreate(
                    [
                        'card_id' => $card->id,
                        'user_id' => $user->id,
                        'step_id' => $card->step_id // Note tied to current step
                    ],
                    [
                        'content' => $request->notes
                    ]
                );
            }
        }

        // Remove notes & assignee_ids from data because they are not columns or handled separately
        if (isset($data['notes'])) unset($data['notes']);
        if (isset($data['assignee_ids'])) unset($data['assignee_ids']);

        $card->update($data);
        return redirect()->back()->with('success', 'Data diperbarui.');
    }

    // HAPUS KARTU
    public function destroy(Card $card)
    {
        $card->delete();
        return redirect()->back()->with('success', 'Kartu berhasil dihapus.');
    }

    // PINDAH KARTU
    public function move(Request $request, Card $card)
    {
        $request->validate(['step_id' => 'required|exists:steps,id']);

        DB::transaction(function () use ($request, $card) {
            $targetStep = Step::find($request->step_id);
            $completedStepNames = ['Selesai', 'Done', 'Finish', 'Completed', 'Success'];
            $currentStepIsCompleted = in_array($card->step->name ?? '', $completedStepNames);
            $targetStepIsCompleted = in_array($targetStep->name, $completedStepNames);
            
            // Deteksi arah: MAJU (sequence naik) atau MUNDUR (sequence turun)
            $currentSequence = $card->step ? $card->step->sequence : 0;
            $targetSequence = $targetStep->sequence;
            $isForward = $targetSequence > $currentSequence;
            $isBackward = $targetSequence < $currentSequence;

            // Data update dasar
            $updateData = [
                'step_id' => $request->step_id, 
                'revision_notes' => null,
                'status' => $targetStepIsCompleted ? 'completed' : 'in_progress'
            ];

            // === LOGIKA ACTIVITY LOG BERDASARKAN ARAH ===
            
            if ($isForward) {
                // MAJU → Tugas selesai untuk semua assignee saat ini
                if ($card->assignees->count() > 0) {
                    foreach ($card->assignees as $assignee) {
                        $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'approved', 'completed_at' => now()]);
                        ActivityLog::create([
                            'card_id' => $card->id,
                            'user_id' => $assignee->id,
                            'action' => 'completed_step',
                            'details' => json_encode(['msg' => "Menyelesaikan tahap {$card->step->name}: {$card->title}"])
                        ]);
                    }
                } elseif ($card->assignee_id) {
                    ActivityLog::create([
                        'card_id' => $card->id,
                        'user_id' => $card->assignee_id,
                        'action' => 'completed_step',
                        'details' => json_encode(['msg' => "Menyelesaikan tahap {$card->step->name}: {$card->title}"])
                    ]);
                }
            } elseif ($isBackward) {
                // MUNDUR → Revisi, hapus completed_step log untuk kartu ini
                // Hapus log yang PESANNYA sesuai format penyelesaian target step
                // (Misal balik ke Step 1, berarti penyelesaian Step 1 dibatalkan)
                
                $targetName = $targetStep->name;
                
                // Cari log yg detail-nya mengandung "Menyelesaikan tahap {TargetName}"
                // ATAU "Menyelesaikan tugas" jika targetnya adalah step terakhir/selesai
                
                \App\Models\ActivityLog::where('card_id', $card->id)
                    ->where('action', 'completed_step')
                    ->where('details', 'LIKE', '%Menyelesaikan tahap ' . $targetName . '%')
                    ->delete();

                // Jika kita meninggalkan step Selesai, hapus juga log "Menyelesaikan tugas"
                if ($currentStepIsCompleted) {
                     \App\Models\ActivityLog::where('card_id', $card->id)
                        ->where('action', 'completed_step')
                        ->where('details', 'LIKE', '%Menyelesaikan tugas%')
                        ->delete();
                }
                    
                // Reset assignee status
                if ($card->assignees->count() > 0) {
                    foreach ($card->assignees as $assignee) {
                        $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'in_progress', 'completed_at' => null]);
                    }
                }
            }

            $newAssigneeIds = [];

            // 1. Ambil Default Assignees dari Kolom Tujuan
            if ($targetStep->defaultAssignees && $targetStep->defaultAssignees->count() > 0) {
                $newAssigneeIds = $targetStep->defaultAssignees->pluck('id')->toArray();
            } elseif ($targetStep->default_assignee_id) {
                $newAssigneeIds = [$targetStep->default_assignee_id];
            }

            // 2. Update card assignees
            if (!empty($newAssigneeIds)) {
                $updateData['assignee_id'] = $newAssigneeIds[0];
            }

            // 3. Update Deadline jika kolom tujuan punya default days
            if ($targetStep->default_days) {
                $updateData['due_date'] = now()->addDays($targetStep->default_days);
            }

            // Lakukan Update
            $card->update($updateData);

            // Sync pivot table untuk assignee baru
            if (!empty($newAssigneeIds)) {
                $pivotStatus = $targetStepIsCompleted ? 'approved' : 'in_progress';
                $pivotCompletedAt = $targetStepIsCompleted ? now() : null;
                $card->assignees()->syncWithPivotValues($newAssigneeIds, ['status' => $pivotStatus, 'completed_at' => $pivotCompletedAt]);
            }

            // Log Activity MOVE
            $card->refresh();
            $picNames = 'Belum ada PIC';
            
            if ($card->assignees && $card->assignees->count() > 0) {
                $picNames = $card->assignees->pluck('name')->join(', ');
            } elseif ($card->assignee) {
                $picNames = $card->assignee->name;
            }

            ActivityLog::create([
                'card_id' => $card->id,
                'user_id' => Auth::id(),
                'action' => 'moved', 
                'details' => json_encode(['msg' => "Geser ke {$targetStep->name}. PIC Sekarang: {$picNames}"])
            ]);

            // NOTIFY NEW ASSIGNEES (After Move)
            $card->refresh();
            foreach ($card->assignees as $assignee) {
                if ($assignee->id !== Auth::id()) {
                    $assignee->notify(new \App\Notifications\CardMoved($card, Auth::user(), $targetStep->name));
                }
            }

        });

        return redirect()->back();
    }

    // PLANNING
    public function updatePlanning(Request $request, Card $card)
    {
        $data = $request->validate([
            'assignments' => 'array',
            'assignments.*.step_id' => 'required',
            'assignments.*.user_id' => 'nullable',
            'assignments.*.due_date' => 'nullable',
        ]);

        foreach ($data['assignments'] as $plan) {
            CardAssignment::updateOrCreate(
                ['card_id' => $card->id, 'step_id' => $plan['step_id']],
                ['user_id' => $plan['user_id'], 'due_date' => $plan['due_date']]
            );
        }
        return redirect()->back();
    }

    // ACC
    public function approve(Request $request, Card $card)
    {
        $request->validate(['next_step_id' => 'required', 'next_assignee_id' => 'required']);
        
        // Cek apakah step tujuan adalah step terakhir atau "Selesai"
        $nextStep = Step::find($request->next_step_id);
        $status = 'in_progress';
        if (in_array(strtolower($nextStep->name), ['selesai', 'done', 'finish', 'completed'])) {
            $status = 'completed';
        }

        // Log Activity & History untuk semua assignee SEBELUM dipindah/diganti
        // Ini penting agar tercatat di "Riwayat Aktivitas" dan "Top Employee"
        if ($card->assignees->count() > 0) {
            foreach ($card->assignees as $assignee) {
                // Update pivot status
                $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'approved', 'completed_at' => now()]);
                
                // Buat Log Aktivitas "Selesai" untuk masing-masing user
                ActivityLog::create([
                    'card_id' => $card->id,
                    'user_id' => $assignee->id,
                    'action' => 'completed_step', // Action khusus untuk tracking stats
                    'details' => json_encode(['msg' => "Menyelesaikan tahap {$card->step->name}"])
                ]);
            }
        } else {
             // Fallback untuk legacy single assignee
             if ($card->assignee_id) {
                ActivityLog::create([
                    'card_id' => $card->id,
                    'user_id' => $card->assignee_id,
                    'action' => 'completed_step',
                    'details' => json_encode(['msg' => "Menyelesaikan tahap {$card->step->name}"])
                ]);
             }
        }

        // Update Card (Pindah Step & Ganti PIC)
        $card->update([
            'step_id' => $request->next_step_id, 
            'assignee_id' => $request->next_assignee_id, 
            'revision_notes' => null,
            'status' => $status
        ]);
        
        // Reset Assignees (Pivot) untuk step baru?
        // Jika step baru butuh assignee baru (dari request->next_assignee_id), maka kita harus sync pivot.
        // Asumsi: next_assignee_id menjadi SATU-SATUNYA assignee baru di step selanjutnya.
        $card->assignees()->sync([$request->next_assignee_id]);
        
        ActivityLog::create([
            'card_id' => $card->id,
            'user_id' => Auth::id(),
            'action' => 'approved',
            'details' => json_encode(['msg' => "ACC & Lanjut ke {$nextStep->name}."])
        ]);

        // NOTIFY NEXT ASSIGNEE
        $nextAssignee = \App\Models\User::find($request->next_assignee_id);
        if ($nextAssignee && $nextAssignee->id !== Auth::id()) {
            $nextAssignee->notify(new \App\Notifications\CardMoved($card, Auth::user(), $nextStep->name));
        }


        return redirect()->back()->with('success', 'Tugas di-ACC.');
    }

    // REVISI
    public function reject(Request $request, Card $card)
    {
        $request->validate(['revision_notes' => 'required']);
        
        $card->update([
            'revision_notes' => $request->revision_notes,
            'status' => 'rejected' // Kembalikan ke status rejected/in_progress agar bisa disubmit lagi
        ]);
        
        // Reset status semua user ke 'rejected' atau 'in_progress' biar bisa submit lagi
        foreach($card->assignees as $assignee) {
             $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'rejected', 'completed_at' => null]);
        }
        
        ActivityLog::create([
            'card_id' => $card->id,
            'user_id' => Auth::id(),
            'action' => 'rejected',
            'details' => json_encode(['msg' => "Revisi: " . $request->revision_notes])
        ]);

        return redirect()->back()->with('success', 'Catatan revisi dikirim.');
    }
}