<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Upload;
use App\Services\GoogleAppsScriptService;
use Illuminate\Support\Facades\Log;

class BackupUploadsJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    public function handle(GoogleAppsScriptService $gasService): void
    {
        // 1. Hitung Total File yg belum dibackup (Hanya yg statusnya belum, biar progress bar enak dilihat)
        $query = Upload::where('is_backed_up', false)->where('drive_file_id', 'local');
        $totalFiles = $query->count();

        // Update Total di Cache
        // Log::info("Backup Job running. Total files found: $totalFiles");
        \Illuminate\Support\Facades\Cache::put('backup_total', $totalFiles, 600);
        
        if ($totalFiles === 0) {
             \Illuminate\Support\Facades\Cache::put('backup_running', false, 600);
             return;
        }

        $processedCount = 0;

        // 2. Ambil semua file (Chunking biar hemat memori)
        $query->chunk(10, function($uploads) use (&$processedCount, $gasService) {
            foreach ($uploads as $upload) {
                try {
                    \Illuminate\Support\Facades\Cache::put('backup_current_file', $upload->file_name, 600);
                    
                    $fileLocalPath = public_path('uploads/' . $upload->file_name);
                    
                    if (!file_exists($fileLocalPath)) {
                        \Log::warning("File fisik tidak ditemukan: {$upload->id}");
                        continue;
                    }

                    $fileContent = file_get_contents($fileLocalPath);
                    $taskName = $upload->card->task->name ?? 'Uncategorized';
                    $taskNameSanitized = preg_replace('/[^A-Za-z0-9 _-]/', '', $taskName); // Simple sanitize
                    
                    // Upload via GAS (It handles folder creation)
                    $result = $gasService->uploadFile(
                        $fileContent, 
                        $upload->file_name, 
                        $upload->mime_type, 
                        $taskNameSanitized
                    );

                    // 3. Update Database
                    $upload->update([
                        'drive_file_id' => $result->id,
                        'drive_web_view_link' => $result->webViewLink,
                        'is_backed_up' => true,
                        'backup_at' => now(),
                        'file_size' => filesize($fileLocalPath)
                    ]);
                    
                    // Juga update folder id di task jika belum ada (optional, GAS return folderId usually but service might need update)
                    if (isset($result->folderId) && (!$upload->card->task->drive_folder_id || $upload->card->task->drive_folder_id == 'local_' . time())) {
                         $upload->card->task->update(['drive_folder_id' => $result->folderId]);
                    }

                    \Log::info("Backup Sukses (GAS): {$upload->file_name} (ID: {$result->id}) ke Folder: {$taskName}");
                    
                    // Update Cache Last Link hanya jika sukses
                    \Illuminate\Support\Facades\Cache::put('backup_last_link', $result->webViewLink, 600); 

                } catch (\Exception $e) {
                    \Log::error("Backup Gagal ID {$upload->id}: " . $e->getMessage());
                } finally {
                    // Update Progress setiap 1 file selesai
                    $processedCount++;
                    \Illuminate\Support\Facades\Cache::put('backup_progress', $processedCount, 600);
                }
            }
        });

        // Selesai
        \Illuminate\Support\Facades\Cache::put('backup_running', false, 600);
    }
}

