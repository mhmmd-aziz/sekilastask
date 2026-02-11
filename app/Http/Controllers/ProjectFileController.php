<?php

namespace App\Http\Controllers;

use App\Models\ProjectFile;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ProjectFileController extends Controller
{
    /**
     * Upload file atau simpan link untuk project
     */
    public function store(Request $request)
    {
        $rules = [
            'task_id' => 'required|exists:tasks,id',
            'type'    => 'required|in:file,link',
            'original_name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:1000',
        ];

        if ($request->type === 'link') {
            $rules['url'] = 'required|url';
        } else {
            $rules['file'] = 'required|file|max:51200'; // Max 50MB
        }

        $request->validate($rules);

        $user = Auth::user();

        if ($request->type === 'file') {
            $file = $request->file('file');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $filePath = $file->storeAs('project_files', $fileName, 'public');

            ProjectFile::create([
                'task_id'       => $request->task_id,
                'uploaded_by'   => $user->id,
                'original_name' => $file->getClientOriginalName(),
                'file_name'     => $fileName,
                'file_path'     => $filePath,
                'mime_type'     => $file->getMimeType(),
                'size'          => $file->getSize(),
                'type'          => 'file',
                'description'   => $request->description,
            ]);
        } else {
            ProjectFile::create([
                'task_id'       => $request->task_id,
                'uploaded_by'   => $user->id,
                'original_name' => $request->original_name ?? 'Link',
                'type'          => 'link',
                'url'           => $request->url,
                'description'   => $request->description,
            ]);
        }

        return redirect()->back()->with('success', 'File berhasil ditambahkan!');
    }

    /**
     * Hapus project file
     */
    public function destroy(ProjectFile $projectFile)
    {
        // Hapus file fisik jika ada
        if ($projectFile->type === 'file' && $projectFile->file_path) {
            Storage::disk('public')->delete($projectFile->file_path);
        }

        $projectFile->delete();

        return redirect()->back()->with('success', 'File berhasil dihapus!');
    }
}
