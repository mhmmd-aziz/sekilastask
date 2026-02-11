<?php

use App\Models\Task;
use App\Models\Card;
use App\Models\CardNote;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Testing CardNote model...\n";
try {
    $count = CardNote::count();
    echo "CardNote count: $count\n";
} catch (\Exception $e) {
    echo "Error querying CardNote: " . $e->getMessage() . "\n";
}

echo "Testing Eager Loading...\n";
try {
    $task = Task::with([
        'steps.cards.notes.user',
        'steps.cards.notes.step'
    ])->first();
    
    echo "Task loaded successfully: " . ($task ? $task->name : 'None') . "\n";
    
    if ($task) {
        foreach ($task->steps as $step) {
            foreach ($step->cards as $card) {
                echo "Card: " . $card->title . " - Notes: " . $card->notes->count() . "\n";
                foreach ($card->notes as $note) {
                    echo " - Note by: " . ($note->user ? $note->user->name : 'Unknown') . "\n";
                }
            }
        }
    }

    echo "Testing JSON Serialization...\n";
    $json = json_encode($task);
    if ($json === false) {
        echo "JSON Encode Error: " . json_last_error_msg() . "\n";
    } else {
        echo "JSON Encode Success. Length: " . strlen($json) . "\n";
    }

} catch (\Exception $e) {
    echo "FATAL ERROR during Eager Loading: \n";
    echo $e->getMessage() . "\n";
    echo $e->getTraceAsString();
}
