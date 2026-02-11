<?php
require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Google\Client;
use Google\Service\Drive;

echo "--- TEST ROOT CREATION --- \n";

$credPath = storage_path('app/google/credentials.json');
$client = new Client();
$client->setAuthConfig($credPath);
$client->addScope(Drive::DRIVE);
$driveService = new Drive($client);

try {
    echo "Creating file in ROOT...\n";
    $fileMeta = new \Google\Service\Drive\DriveFile([
        'name' => 'root_test_' . time() . '.txt'
    ]);
    $content = "Root test";
    
    $file = $driveService->files->create($fileMeta, [
        'data' => $content,
        'mimeType' => 'text/plain',
        'uploadType' => 'multipart',
        'fields' => 'id, name, webViewLink'
    ]);
    
    echo "SUCCESS! ID: " . $file->getId() . "\n";
    echo "Link: " . $file->getWebViewLink() . "\n";
    
    // Cleanup
    $driveService->files->delete($file->getId());

} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
