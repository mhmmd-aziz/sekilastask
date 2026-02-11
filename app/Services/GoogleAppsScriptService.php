<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GoogleAppsScriptService
{
    protected $scriptUrl;

    public function __construct()
    {
        $this->scriptUrl = env('GOOGLE_SCRIPT_URL');
    }

    /**
     * Upload file to Google Drive via Apps Script
     *
     * @param string $fileContent Raw file content
     * @param string $fileName
     * @param string $mimeType
     * @param string $folderName (Optional)
     * @return object {id, webViewLink, folderId}
     * @throws \Exception
     */
    public function uploadFile($fileContent, $fileName, $mimeType, $folderName = 'Sekilas Backup')
    {
        if (!$this->scriptUrl) {
            throw new \Exception("GOOGLE_SCRIPT_URL not configured in .env");
        }

        // Encode payload
        $payload = [
            'folderName' => $folderName,
            'fileName' => $fileName,
            'mimeType' => $mimeType,
            'fileData' => base64_encode($fileContent),
        ];

        // Send Request
        // Note: GAS Web App requires following redirects usually, but Http::post handles it often.
        // We might need to ensure we follow redirects if GAS returns 302.
        $response = Http::post($this->scriptUrl, $payload);

        if ($response->failed()) {
            Log::error('GAS Upload Failed', ['status' => $response->status(), 'body' => $response->body()]);
            throw new \Exception("Failed to connect to Google Apps Script: " . $response->status());
        }

        $result = $response->json();

        if (isset($result['status']) && $result['status'] === 'error') {
            throw new \Exception("GAS Error: " . ($result['message'] ?? 'Unknown error'));
        }

        if (!isset($result['fileId'])) {
            // Sometimes GAS returns HTML on error despite us expecting JSON
            Log::error('GAS Invalid Response', ['body' => $response->body()]);
            throw new \Exception("Invalid response from Google Apps Script");
        }

        // Return generic object to match expected interface
        return (object) [
            'id' => $result['fileId'],
            'webViewLink' => $result['webViewLink'],
            'folderId' => $result['folderId'] ?? null
        ];
    }
}
