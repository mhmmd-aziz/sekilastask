<?php
require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Google\Client;
use Google\Service\Drive;

echo "--- DEBUG GOOGLE DRIVE ACCESS ---\n";

// 1. Check Credentials File
$credPath = storage_path('app/google/credentials.json');
echo "Credentials Path: $credPath\n";
if (!file_exists($credPath)) {
    echo "ERROR: Credentials file NOT FOUND!\n";
    exit;
}

$creds = json_decode(file_get_contents($credPath), true);
$clientEmail = $creds['client_email'] ?? 'UNKNOWN';
echo "Service Account Email: $clientEmail\n";

// 2. Check Parent ID
$parentId = trim(env('GOOGLE_DRIVE_PARENT_ID'));
echo "Parent Folder ID (env): '$parentId'\n";
echo "Parent Folder ID Length: " . strlen($parentId) . "\n";

// 3. Initialize Client Manually to be sure
$client = new Client();
$client->setAuthConfig($credPath);
$client->addScope(Drive::DRIVE);
$driveService = new Drive($client);

// 4. Try to Get Folder Metadata
echo "\nAttempting to GET folder metadata...\n";
try {
    $file = $driveService->files->get($parentId, ['fields' => 'id, name, permissions, webViewLink, capabilities']);
    echo "SUCCESS! Found Folder: " . $file->getName() . " (ID: " . $file->getId() . ")\n";
    echo "Link: " . $file->getWebViewLink() . "\n";
    echo "Can Add Children: " . ($file->getCapabilities()->canAddChildren ? 'YES' : 'NO') . "\n";
    
} catch (\Google\Service\Exception $e) {
    echo "API ERROR: " . $e->getMessage() . "\n";
    $errs = json_decode($e->getMessage(), true);
    if(isset($errs['error']['errors'])) {
        print_r($errs['error']['errors']);
    }
} catch (\Exception $e) {
    echo "GENERAL ERROR: " . $e->getMessage() . "\n";
}
