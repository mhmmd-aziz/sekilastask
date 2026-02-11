try {
    echo "Checking Route:\n";
    $route = app('router')->getRoutes()->getByName('dashboard');
    echo $route ? "Route 'dashboard' exists.\n" : "Route 'dashboard' NOT FOUND.\n";

    echo "\nChecking Task Model:\n";
    $task = \App\Models\Task::first();
    if ($task) {
        echo "Task found. ID: " . $task->id . ", UUID: " . ($task->uuid ?? 'NULL') . "\n";
    } else {
        echo "No Tasks found.\n";
    }

    echo "\nChecking Dashboard Controller:\n";
    $controller = app(\App\Http\Controllers\DashboardController::class);
    echo "Controller instantiated.\n";
    
    echo "\nChecking HandleInertiaRequests Logic:\n";
    $tasks = \App\Models\Task::select('id', 'uuid', 'name')->latest()->take(5)->get();
    echo "Tasks fetched for menu: " . $tasks->count() . "\n";
    foreach($tasks as $t) {
        echo "- " . $t->name . " (" . $t->uuid . ")\n";
    }

} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
