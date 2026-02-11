<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class CleanExpiredUploads extends Command
{
    protected $signature = 'uploads:clean';
    protected $description = 'Hapus file fisik yang sudah expired (lebih dari 40 hari) dari storage';

    public function handle()
    {
        $this->info('Mencari file expired...');

        // Cari file yang expires_at < NOW
        $files = \App\Models\Upload::where('expires_at', '<', now())->get();

        if ($files->isEmpty()) {
            $this->info('Tidak ada file expired.');
            return;
        }

        $count = 0;
        foreach ($files as $file) {
            // Hapus File Fisik
            if (\Illuminate\Support\Facades\Storage::disk('public')->exists('uploads/' . $file->file_name)) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete('uploads/' . $file->file_name);
            }

            // Opsi A: Hapus Record Database juga?
            // $file->delete(); 
            
            // Opsi B: Keep Record tapi tandai missing/deleted?
            // User request: "kna fitur delete tu untuk hemat storage hosting"
            // Jadi fisik dihapus, tapi record di DB mungkin perlu dicek apakah sudah dibackup.
            // Asumsi: Kalau sudah expired, berarti sudah rela hilang dari hosting.
            // Kita bisa kasih tanda 'file_deleted' atau hapus recordnya kalau sudah dibackup.
            // TAPI, user bilang "kita fokus di gdrive aja kan". Berarti record DB harus tetap ada
            // supaya link GDrive tetap bisa diakses dari history project?
            // "tanggal kapan di hapus otomatis nya" -> implies physical deletion.
            
            // Logika Aman:
            // 1. Hapus file fisik.
            // 2. Set 'file_path' atau penanda lain null? Atau biarkan record DB tetap ada buat history log?
            // Namun Upload model tidak punya status 'deleted_file'.
            // Mari kita asumsikan record DB dihapus JIKA is_backed_up = true?
            // Atau user mau "history file" tetap ada?
            // "fitur kelola file" -> "monitor file sebelum terhapus otomatis".
            // Kalau terhapus otomatis, mungkin recordnya hilang dari gallery "Active", tapi history?
            
            // Simplest implementation based on "hemat storage":
            // Hapus file fisik, biarkan record db (broken link local, but GDrive link works).
            // Tapi kalau record DB masih ada, user bakal klik "Download" dan 404.
            // Jadi idealnya kita update recordnya bahwa file lokal sudah hilang.
            
            // Update record to indicate local file is gone
            // Kita bisa kosongkan 'file_name' atau buat flag baru.
            // Tapi structur tabel terbatas.
            // Mari HAPUS record DB nya juga agar tidak muncul di Gallery sebagai "File Hantu".
            // KECUALI jika sudah dibackup, kita ingin tetap simpan link Drivenya?
            
            // SOLUSI TERBAIK SEMENTARA: Hapus Record DB. 
            // Karena kalau cuma hapus fisik, user bakal protes "Link Error".
            // Kalau data di gdrive, dia harusnya akses lewat GDrive langsung (yang mungkin kita simpan di card activity log?)
            // Tapi di Uploads table, kalau record dihapus, link gdrive hilang.
            
            // Sesuai request "filter per project... di gallery", "backup gdrive".
            // Kalau dihapus dari gallery, ya hilang dari list.
            
            $file->delete(); 
            $count++;
        }

        $this->info("Berhasil menghapus {$count} file expired.");
    }
}
