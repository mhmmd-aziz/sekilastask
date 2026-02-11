<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "Checking 'tasks' table schema:\n";
$columns = Schema::getColumnListing('tasks');
if (in_array('uuid', $columns)) {
    echo " - uuid column EXISTS in tasks.\n";
    $nullCount = DB::table('tasks')->whereNull('uuid')->count();
    echo " - Tasks with NULL uuid: $nullCount\n";
    
    $first = DB::table('tasks')->first();
    if($first) echo " - Sample UUID: " . $first->uuid . "\n";
} else {
    echo " - uuid column MISSING in tasks.\n";
}

echo "\nChecking 'cards' table schema:\n";
$columns = Schema::getColumnListing('cards');
if (in_array('uuid', $columns)) {
    echo " - uuid column EXISTS in cards.\n";
        $nullCount = DB::table('cards')->whereNull('uuid')->count();
    echo " - Cards with NULL uuid: $nullCount\n";
} else {
    echo " - uuid column MISSING in cards.\n";
}

echo "\nChecking Route 'dashboard':\n";
$routes = app('router')->getRoutes();
$dashboard = $routes->getByName('dashboard');
if ($dashboard) {
    echo " - Route 'dashboard' EXISTS. Handler: " . $dashboard->getActionName() . "\n";
} else {
    echo " - Route 'dashboard' NOT FOUND.\n";
}
