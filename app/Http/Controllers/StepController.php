<?php

namespace App\Http\Controllers;

use App\Models\Step;
use App\Models\Task;
use App\Services\GoogleDriveService;
use Illuminate\Http\Request;

class StepController extends Controller
{
    protected $drive;

    public function __construct(GoogleDriveService $driveService)
    {
        $this->drive = $driveService;
    }

    public function store(Request $request)
{
    $request->validate([
        'task_id' => 'required|exists:tasks,id',
        'name' => 'required|string|max:50',
        'default_assignee_ids' => 'nullable|array', // ARRAY
        'default_assignee_ids.*' => 'exists:users,id',
        'default_days' => 'nullable|integer|min:1', // Validasi Deadline
    ]);

    $task = \App\Models\Task::findOrFail($request->task_id);
    
    // FIX: Skip Drive Folder Creation (Quota Limit)
    // $folderId = $this->drive->createFolder($request->name, $task->drive_folder_id);
    $folderId = 'local_step_' . time();

    $sequence = \App\Models\Step::where('task_id', $task->id)->max('sequence') + 1;

    $step = \App\Models\Step::create([
        'task_id' => $task->id,
        'name' => $request->name,
        'drive_folder_id' => $folderId,
        'sequence' => $sequence,
        // 'default_assignee_id' => $request->default_assignee_id, // Deprecated single
        'default_days' => $request->default_days
    ]);

    // Sync Multiple Assignees
    if ($request->has('default_assignee_ids')) {
        $step->defaultAssignees()->sync($request->default_assignee_ids);
        
        // AUTO-SET SINGLE ASSIGNEE FOR BACKWARD COMPATIBILITY
        // Jika user pilih 1 orang, set ke kolom lama juga
        if (count($request->default_assignee_ids) > 0) {
            $step->update(['default_assignee_id' => $request->default_assignee_ids[0]]);
        }
    }
    
    return redirect()->back();
    // return redirect()->back()->with('success', 'Kolom dibuat!'); // Jangan double redirect
}

    public function update(Request $request, Step $step)
    {
        $request->validate([
            'name' => 'required|string|max:50',
            'default_assignee_ids' => 'nullable|array',
            'default_assignee_ids.*' => 'exists:users,id',
            'default_days' => 'nullable|integer|min:1',
        ]);

        $step->update([
            'name' => $request->name,
            // 'default_assignee_id' => $request->default_assignee_id ?: null,
            'default_days' => $request->default_days ?: null
        ]);

        // Sync Assignees
        if ($request->has('default_assignee_ids')) {
            $userIDs = $request->default_assignee_ids ?: [];
            $step->defaultAssignees()->sync($userIDs);

            // Backward Compatibility
            $firstUser = count($userIDs) > 0 ? $userIDs[0] : null;
            $step->update(['default_assignee_id' => $firstUser]);
        }

        return redirect()->back()->with('success', 'Kolom berhasil diperbarui!');
    }

    public function destroy(Step $step)
    {
        // Opsi: Hapus kolom jika kosong. 
        // Untuk keamanan data drive, kita hapus di DB saja, folder drive biarkan (safety).
        if($step->cards()->count() > 0) {
            return redirect()->back()->with('error', 'Gagal! Kolom ini masih ada tugasnya.');
        }

        $step->delete();
        return redirect()->back();
    }
}