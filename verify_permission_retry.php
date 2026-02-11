<?php
require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Services\GoogleDriveService;

try {
    echo "Re-Verifying Upload Permission...\n";
    $service = new GoogleDriveService();
    
    $content = "Permission check " . date('Y-m-d H:i:s');
    $fileName = "permission_check_" . time() . ".txt";
    $mimeType = "text/plain";
    
    $parentId = env('GOOGLE_DRIVE_PARENT_ID');
    echo "Target Folder: $parentId\n";
    
    $file = $service->uploadFile($content, $fileName, $mimeType, $parentId);
    
    echo "SUCCESS: File uploaded. ID: " . $file->id . "\n";
    
    // Cleanup
    $service->deleteFile($file->id);
    echo "SUCCESS: Test file deleted.\n";

} catch (\Exception $e) {
    echo "FAILED: " . $e->getMessage() . "\n";
}
