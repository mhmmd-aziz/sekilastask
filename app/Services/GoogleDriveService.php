<?php

namespace App\Services;

use Google\Client;
use Google\Service\Drive;
use Google\Service\Drive\DriveFile;
use Google\Service\Drive\Permission;

class GoogleDriveService
{
    protected $client;
    protected $service;

    public function __construct()
    {
        // 1. SET PATH KUNCI (SESUAI LANGKAH 1 DI ATAS)
        $authConfigPath = storage_path('app/google/credentials.json');

        // Cek dulu filenya ada ga, biar ga error ghaib
        if (!file_exists($authConfigPath)) {
            throw new \Exception("File Kunci Google Drive tidak ditemukan di: " . $authConfigPath);
        }

        $this->client = new Client();
        $this->client->setAuthConfig($authConfigPath); 
        $this->client->addScope(Drive::DRIVE);
        $this->service = new Drive($this->client);
    }

    // Fungsi Cek Folder User (Biar file rapi per nama orang)
    public function ensureUserFolderExists($parentFolderId, $userName)
    {
        // Kalau parent folder null/tidak ada, simpan di folder 'SEKILASTASK' (PARENT_ID)
        if (!$parentFolderId) {
            $parentFolderId = env('GOOGLE_DRIVE_PARENT_ID');
        }

        $q = "mimeType='application/vnd.google-apps.folder' and name='" . $userName . "' and trashed=false";
        if ($parentFolderId) {
            $q .= " and '" . $parentFolderId . "' in parents";
        }

        $files = $this->service->files->listFiles([
            'q' => $q,
            'supportsAllDrives' => true,
            'includeItemsFromAllDrives' => true
        ])->getFiles();

        if (count($files) > 0) {
            return $files[0]->getId();
        }

        return $this->createFolder($userName, $parentFolderId);
    }

    public function createFolder($folderName, $parentId = null)
    {
        // FIX: Jika tidak ada parent, pakai folder induk dari .env biar quota ikut admin
        if (!$parentId) {
            $parentId = env('GOOGLE_DRIVE_PARENT_ID');
        }

        $fileMetadata = new DriveFile([
            'name' => $folderName,
            'mimeType' => 'application/vnd.google-apps.folder',
            // Jika parentId kosong, jangan set parents (otomatis root)
            'parents' => $parentId ? [$parentId] : [] 
        ]);

        $folder = $this->service->files->create($fileMetadata, [
            'fields' => 'id',
            'supportsAllDrives' => true
        ]);
        $this->setPublicPermission($folder->id);
        
        return $folder->id;
    }

    public function uploadFile($fileContent, $fileName, $mimeType, $parentId = null)
    {
        $fileMetadata = new DriveFile([
            'name' => $fileName,
            'parents' => $parentId ? [$parentId] : []
        ]);

        $file = $this->service->files->create(
            $fileMetadata,
            [
                'data' => $fileContent,
                'mimeType' => $mimeType,
                'uploadType' => 'multipart',
                'fields' => 'id, name, webViewLink, webContentLink, thumbnailLink',
                'supportsAllDrives' => true
            ]
        );

        // WAJIB: Buka izin biar bisa dilihat di web
        $this->setPublicPermission($file->id);

        return $file;
    }

    private function setPublicPermission($fileId)
    {
        $permission = new Permission();
        $permission->setType('anyone');
        $permission->setRole('reader');
        try {
            $this->service->permissions->create($fileId, $permission);
        } catch (\Exception $e) {
            // Lanjut aja kalau udah ada izinnya
        }
    }
}