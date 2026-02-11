<?php
require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Google\Client;
use Google\Service\Drive;

echo "--- DEBUG FOLDER LIST & ENV ---\n";

// 1. Inspect ENV variable for hidden chars
$parentId = env('GOOGLE_DRIVE_PARENT_ID');
echo "Parent ID from ENV: [$parentId]\n";
echo "Hex Dump: " . bin2hex($parentId) . "\n";

$credPath = storage_path('app/google/credentials.json');
$client = new Client();
$client->setAuthConfig($credPath);
$client->addScope(Drive::DRIVE);
$driveService = new Drive($client);

// 2. List ALL folders accessible
echo "\nListing ALL accessible folders (limit 10)...\n";
try {
    $optParams = [
        'pageSize' => 10,
        'fields' => 'nextPageToken, files(id, name, owners)',
        'q' => "mimeType = 'application/vnd.google-apps.folder' and trashed = false"
    ];
    $results = $driveService->files->listFiles($optParams);

    if (count($results->getFiles()) == 0) {
        echo "No folders found.\n";
    } else {
        echo "Found folders:\n";
        foreach ($results->getFiles() as $file) {
            echo " - Name: " . $file->getName() . " | ID: " . $file->getId() . "\n";
            echo "   Owner: " . ($file->getOwners()[0]->emailAddress ?? 'Unknown') . "\n";
            
            if ($file->getId() === $parentId) {
                echo "   *** MATCHES TARGET PARENT ID! ***\n";
            }
        }
    }
} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
