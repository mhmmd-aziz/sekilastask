<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Tasks Table
        Schema::table('tasks', function (Blueprint $table) {
            $table->uuid('uuid')->after('id')->nullable();
        });

        // Populate UUIDs for existing tasks
        DB::table('tasks')->orderBy('id')->chunk(100, function ($tasks) {
            foreach ($tasks as $task) {
                DB::table('tasks')
                    ->where('id', $task->id)
                    ->update(['uuid' => (string) Str::uuid()]);
            }
        });

        // Make UUID not null and unique
        Schema::table('tasks', function (Blueprint $table) {
            $table->uuid('uuid')->nullable(false)->unique()->change();
        });

        // Cards Table
        Schema::table('cards', function (Blueprint $table) {
            $table->uuid('uuid')->after('id')->nullable();
        });

        // Populate UUIDs for existing cards
        DB::table('cards')->orderBy('id')->chunk(100, function ($cards) {
            foreach ($cards as $card) {
                DB::table('cards')
                    ->where('id', $card->id)
                    ->update(['uuid' => (string) Str::uuid()]);
            }
        });

        // Make UUID not null and unique
        Schema::table('cards', function (Blueprint $table) {
            $table->uuid('uuid')->nullable(false)->unique()->change();
        });
    }

    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropColumn('uuid');
        });

        Schema::table('cards', function (Blueprint $table) {
            $table->dropColumn('uuid');
        });
    }
};
