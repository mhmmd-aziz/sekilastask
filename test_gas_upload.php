<?php
require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Services\GoogleAppsScriptService;

echo "--- TEST GAS UPLOAD ---\n";

try {
    $service = new GoogleAppsScriptService();
    
    $content = "Hello from Laravel via GAS! " . date('Y-m-d H:i:s');
    $fileName = "gas_test_" . time() . ".txt";
    $mimeType = "text/plain";
    $folderName = "Sekilas Backup Test"; // Should create this folder in your Drive
    
    echo "Uploading '$fileName' to folder '$folderName'...\n";
    
    $result = $service->uploadFile($content, $fileName, $mimeType, $folderName);
    
    echo "SUCCESS!\n";
    echo "File ID: " . $result->id . "\n";
    echo "Link: " . $result->webViewLink . "\n";

} catch (\Exception $e) {
    echo "FAILED: " . $e->getMessage() . "\n";
}
