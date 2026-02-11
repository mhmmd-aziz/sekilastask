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
    Schema::create('card_assignments', function (Blueprint $table) {
        $table->id();
        $table->foreignId('card_id')->constrained()->onDelete('cascade');
        $table->foreignId('step_id')->constrained()->onDelete('cascade'); // Kolom mana?
        $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null'); // Siapa PIC-nya?
        $table->date('due_date')->nullable(); // Kapan deadlinenya?
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('card_assignments');
    }
};
