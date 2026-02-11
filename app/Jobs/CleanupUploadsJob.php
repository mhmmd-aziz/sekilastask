<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Upload;
use Illuminate\Support\Facades\Log;

class CleanupUploadsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Cari file yang SUDAH dibackup dan LEBIH DARI 7 HARI (default)
        $retentionDays = 7;
        $cutoffDate = now()->subDays($retentionDays);

        $uploads = Upload::where('is_backed_up', true)
            ->where('drive_file_id', '!=', 'local') // Pastikan ada ID Drive
            ->where('created_at', '<', $cutoffDate) // Sudah tua
            ->whereNotNull('drive_web_view_link') // Link backup aman
            ->limit(50) // Limit biar ga berat
            ->get();

        foreach ($uploads as $upload) {
            try {
                $fileLocalPath = public_path('uploads/' . $upload->file_name);
                
                // Hapus File Fisik
                if (file_exists($fileLocalPath)) {
                    unlink($fileLocalPath);
                    \Log::info("File lokal dihapus (Cleanup): {$upload->file_name}");
                }

                // Update Link di DB biar ngarah ke Google Drive
                $upload->update([
                    'webViewLink' => $upload->drive_web_view_link,
                    // Optional: Ubah nama biar ketahuan kalo link drive
                    // 'file_name' => '[DRIVE] ' . $upload->file_name, 
                ]);

            } catch (\Exception $e) {
                \Log::error("Cleanup Gagal ID {$upload->id}: " . $e->getMessage());
            }
        }
    }
}
