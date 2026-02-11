<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use App\Services\GoogleDriveService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use App\Models\ActivityLog;

class TaskController extends Controller
{
    protected $drive;

    public function __construct(GoogleDriveService $driveService)
    {
        $this->drive = $driveService;
    }

    public function index()
    {
        $user = Auth::user();

        if ($user->role === 'admin') {
            // Get Projects with task counts for progress bars
            $tasks = Task::withCount(['cards', 'cards as completed_cards_count' => function ($query) {
                $query->whereHas('step', function ($q) {
                    $q->where('name', 'Selesai');
                });
            }])->latest()->get();

            // Calculate Global Stats
            $totalProjects = $tasks->count();
            $totalCards = \App\Models\Card::count();
            $completedCards = \App\Models\Card::whereHas('step', function ($q) {
                $q->where('name', 'Selesai');
            })->count();

            return Inertia::render('Admin/Dashboard', [
                'tasks' => $tasks,
                'stats' => [
                    'totalProjects' => $totalProjects,
                    'totalCards' => $totalCards,
                    'completedCards' => $completedCards
                ]
            ]);
        } else {
            // Employee Projects
            // 1. Ambil Project ID dari Activity Log (History Past - Action Apapun)
            $touchedCardIds = \App\Models\ActivityLog::where('user_id', $user->id)->pluck('card_id')->unique();
            $touchedTaskIds = \App\Models\Card::whereIn('id', $touchedCardIds)->pluck('task_id')->unique();

            // 2. Ambil Project ID dari Current Assignments
            $currentTaskIds = Task::whereHas('steps.cards', function($query) use ($user) {
                $query->where('assignee_id', $user->id)
                      ->orWhereHas('assignees', function($q) use ($user) {
                          $q->where('users.id', $user->id);
                      });
            })->pluck('id');

            // 3. Gabungkan Project IDs
            $allTaskIds = $touchedTaskIds->merge($currentTaskIds)->unique();

            $tasks = Task::whereIn('id', $allTaskIds)
                ->with('steps')
                ->latest()
                ->get();

            // Employee Stats
            // Base: semua kartu yang ditugaskan ke user ini
            $myCardsQuery = \App\Models\Card::where(function($q) use ($user) {
                $q->where('assignee_id', $user->id)
                  ->orWhereHas('assignees', fn($sub) => $sub->where('users.id', $user->id));
            });

            // 1. Pending = kartu di project aktif, belum di step Selesai
            $myPendingTasks = (clone $myCardsQuery)
                ->whereHas('task', fn($t) => $t->where('status', 'active'))
                ->whereDoesntHave('step', fn($q) => $q->whereIn('name', ['Selesai', 'Done', 'Finish', 'Completed', 'Success']))
                ->count();
            
            // 2. Completed = hitung dari completed_step activity logs (dikelola otomatis saat card pindah step)
            // Hapus distinct('card_id') agar setiap step yang diselesaikan dihitung poinnya
            $myCompletedTasks = \App\Models\ActivityLog::where('user_id', $user->id)
                ->where('action', 'completed_step')
                ->count();

            // History Widget
            $history = ActivityLog::where('user_id', $user->id)
                ->whereIn('action', ['uploaded', 'moved', 'completed_step']) // Tambahkan completed_step
                ->with(['card.step', 'card.task'])
                ->latest()
                ->take(5)
                ->get()
                ->filter(function($log) {
                    return $log->card;
                });

            return Inertia::render('Employee/Dashboard', [
                'tasks' => $tasks,
                'history' => $history->values(), // Convert to array
                'stats' => [ // Kirim stats baru
                    'pending' => $myPendingTasks,
                    'completed' => $myCompletedTasks
                ]
            ]);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string'
        ]);

        DB::beginTransaction();
        try {
            // FIX: Skip Google Drive Folder Creation (Quota Limit)
            // $mainFolderId = $this->drive->createFolder($request->name);
            $mainFolderId = 'local_' . time(); 

            Task::create([
                'name' => $request->name,
                'description' => $request->description,
                'drive_folder_id' => $mainFolderId
            ]);
            DB::commit();
            return redirect()->back()->with('success', 'Project dibuat!');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with('error', 'Gagal: ' . $e->getMessage());
        }
    }

    public function show(Task $task)
    {
        $user = Auth::user();
        
        $task->load([
            'steps' => function($query) { 
                $query->orderBy('sequence', 'asc')->with(['defaultAssignee', 'defaultAssignees']); 
            },
            'steps.cards.assignee',
            'steps.cards.assignees' => function($q) { $q->withPivot(['status', 'completed_at']); }, // Load Multiple Assignees con Pivot
            'steps.cards.uploads.user',
            'steps.cards.activityLogs.user',
            'steps.cards.step',        // Load Step for Card Header
            'projectFiles.uploader'    // Load Project Schedule Files
        ]);

        if ($user->role === 'admin') {
            $employees = User::where('role', 'employee')->get();
            return Inertia::render('Admin/Board', [ 'task' => $task, 'employees' => $employees ]);
        } else {
            return Inertia::render('Employee/Board', [ 'task' => $task ]);
        }
    }

    public function triggerBackup()
    {
        $user = Auth::user();
        if ($user->role !== 'admin') {
            return redirect()->back()->with('error', 'Unauthorized');
        }

        // Cek apakah backup sedang berjalan
        if (\Illuminate\Support\Facades\Cache::get('backup_running')) {
             return redirect()->back()->with('error', 'Backup sedang berjalan!');
        }

        // 1. Hitung dulu ada berapa yg mau dibackup
        $totalFiles = \App\Models\Upload::where('is_backed_up', false)->where('drive_file_id', 'local')->count();

        if ($totalFiles === 0) {
            return redirect()->back()->with('info', 'Semua file sudah tersimpan di Google Drive. Tidak ada file baru untuk dibackup.');
        }

        // Set status awal dengan Total yang BENAR
        \Illuminate\Support\Facades\Cache::put('backup_running', true, 600);
        \Illuminate\Support\Facades\Cache::put('backup_progress', 0, 600);
        \Illuminate\Support\Facades\Cache::put('backup_total', $totalFiles, 600);
        \Illuminate\Support\Facades\Cache::put('backup_current_file', 'Menyiapkan...', 600);

        // Dispatch Backup Job (SYNC: Biar langsung jalan tanpa queue worker)
        \App\Jobs\BackupUploadsJob::dispatchSync();
        
        // Dispatch Cleanup Job (SYNC)
        \App\Jobs\CleanupUploadsJob::dispatchSync();

        return redirect()->back()->with('success', "Memulai backup $totalFiles file...");
    }

    public function checkBackupStatus()
    {
        return response()->json([
            'running' => \Illuminate\Support\Facades\Cache::get('backup_running', false),
            'progress' => \Illuminate\Support\Facades\Cache::get('backup_progress', 0),
            'total' => \Illuminate\Support\Facades\Cache::get('backup_total', 0),
            'current_file' => \Illuminate\Support\Facades\Cache::get('backup_current_file', ''),
            'last_link' => \Illuminate\Support\Facades\Cache::get('backup_last_link', null),
        ]);
    }

    public function toggleStatus(Task $task)
    {
        // Hanya Admin
        if (Auth::user()->role !== 'admin') {
            return redirect()->back()->with('error', 'Unauthorized');
        }

        // Eager load relasi yang dibutuhkan untuk loop
        $task->load('steps.cards.assignees');

        $newStatus = $task->status === 'completed' ? 'active' : 'completed';
        
        // Ambil semua card IDs via DIRECT DB QUERY (lebih reliable daripada relasi)
        $stepIds = \App\Models\Step::where('task_id', $task->id)->pluck('id')->toArray();
        $cardIds = \App\Models\Card::whereIn('step_id', $stepIds)->pluck('id')->toArray();

        $task->update(['status' => $newStatus]);

        if ($newStatus === 'completed') {
            // === PROJECT SELESAI ===
            foreach ($task->steps as $step) {
                foreach ($step->cards as $card) {
                    $card->update(['status' => 'completed']);
                    foreach ($card->assignees as $assignee) {
                        $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'approved', 'completed_at' => now()]);
                    }
                }
            }

            // Buat completed_step log PER CARD untuk semua assignee
            foreach ($task->steps as $step) {
                foreach ($step->cards as $card) {
                    // Kumpulkan semua assignee IDs (pivot + legacy)
                    $assigneeIds = $card->assignees->pluck('id');
                    if ($card->assignee_id) {
                        $assigneeIds = $assigneeIds->push($card->assignee_id)->unique();
                    }
                    
                    foreach ($assigneeIds as $userId) {
                        // Cek apakah user ini SUDAH punya PROJECT-COMPLETION log untuk CARD INI
                        // (Hanya cek log "Menyelesaikan tugas:" bukan "Menyelesaikan tahap:")
                        // Agar step-level completions dari drag-and-drop tidak memblokir project completion
                        $exists = \App\Models\ActivityLog::where('card_id', $card->id)
                            ->where('user_id', $userId)
                            ->where('action', 'completed_step')
                            ->where('details', 'LIKE', '%Menyelesaikan tugas:%')
                            ->exists();

                        if (!$exists) {
                            \App\Models\ActivityLog::create([
                                'card_id' => $card->id,
                                'user_id' => $userId,
                                'action' => 'completed_step',
                                'details' => json_encode(['msg' => "Menyelesaikan tugas: {$card->title} (Project: {$task->name})"])
                            ]);
                        }
                    }
                    
                    // Notify assignees
                    foreach ($card->assignees as $assignee) {
                        if ($assignee->id !== Auth::id()) {
                            $assignee->notify(new \App\Notifications\ProjectCompleted($task, Auth::user()));
                        }
                    }
                }
            }
        } else {
            // === PROJECT DIBUKA KEMBALI ===
            // Hapus log PER PROJECT yang dibuat saat "toggle status"
            // (Jangan hapus log step completion yang manual)
            
            if (!empty($cardIds)) {
                \App\Models\ActivityLog::whereIn('card_id', $cardIds)
                    ->where('action', 'completed_step')
                    ->where('details', 'LIKE', '%(Project: ' . $task->name . ')%') // Hapus spesifik project complete log
                    ->delete();
            }

            // Reset status kartu dan assignee
            foreach ($task->steps as $step) {
                foreach ($step->cards as $card) {
                    $card->update(['status' => 'in_progress']);
                    foreach ($card->assignees as $assignee) {
                        $card->assignees()->updateExistingPivot($assignee->id, ['status' => 'in_progress', 'completed_at' => null]);
                    }
                }
            }
        }

        return redirect()->back()->with('success', 'Status project diperbarui: ' . ucfirst($newStatus));
    }

    public function completed()
    {
        $user = Auth::user();

        // Ambil activity logs completed_step
        // Kita return LOGS bukan unique card, supaya kalau 1 kartu selesai 2 tahap, dihitung 2x
        $logs = \App\Models\ActivityLog::where('user_id', $user->id)
            ->where('action', 'completed_step')
            ->with(['card.task', 'card.step', 'card.assignees', 'card.step.task'])
            ->latest()
            ->get();

        $completedTasks = $logs->map(function($log) {
            $card = $log->card;
            if (!$card) return null;
            
            // Clone card dan inject data log
            $displayCard = clone $card;
            
            // Gunakan ID unik kombinasi log dan card untuk key React
            $displayCard->id = $log->id; // Override ID kartu dengan ID log agar unik di list
            $displayCard->real_card_id = $card->id; // Simpan ID asli jika perlu
            
            $displayCard->completed_at_log = $log->created_at;
            
            return $displayCard;
        })->filter()->values();

        return Inertia::render('Employee/CompletedActivities', [
            'completedTasks' => $completedTasks
        ]);
    }
}