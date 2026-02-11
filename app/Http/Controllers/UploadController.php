<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\Upload;
use App\Models\StepUserFolder;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;


class UploadController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validasi File
        $request->validate([
            'card_id' => 'required|exists:cards,id',
            'file' => 'required|file|max:51200', // Max 50MB
        ]);

        $user = Auth::user();
        $card = Card::findOrFail($request->card_id);
        $currentStep = $card->step; 

        DB::beginTransaction();
        try {
            // 2. Simpan File di Local Storage (public/uploads)
            $file = $request->file('file');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $mimeType = $file->getMimeType(); // Ambil MIME sebelum dipindah/move
            
            // Pindahkan file ke folder public/uploads
            $file->move(public_path('uploads'), $fileName);

            // 3. Simpan Info File ke Database Aplikasi
            Upload::create([
                'card_id' => $card->id,
                'step_id' => $currentStep->id, 
                'user_id' => $user->id,
                'file_name' => $fileName,                     // Simpan nama file fisik (dengan timestamp)
                'drive_file_id' => 'local',                   // Penanda lokal
                'webViewLink' => '/uploads/' . $fileName,     // Link akses langsung
                'mime_type' => $mimeType,                     // Gunakan MIME yang sudah diambil
                'expires_at' => now()->addDays(40),            // Auto-delete dalam 40 hari
            ]);

            // 4. Catat Log
            ActivityLog::create([
                'card_id' => $card->id,
                'user_id' => $user->id,
                'action' => 'uploaded',
                'details' => json_encode(['file' => $file->getClientOriginalName()]),
            ]);

            DB::commit();
            return redirect()->back()->with('success', 'File berhasil diupload!');

        } catch (\Exception $e) {
            DB::rollBack();
            \Illuminate\Support\Facades\Log::error('Upload Error: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal Upload: ' . $e->getMessage());
        }
    }
}