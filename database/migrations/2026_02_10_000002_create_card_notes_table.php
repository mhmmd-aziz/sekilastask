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
        Schema::create('card_notes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('card_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('step_id')->nullable()->constrained()->onDelete('cascade'); // To track at which step the note was made
            $table->text('content');
            $table->timestamps();
        });

        // Drop notes from card_users pivot if we want to cleanup, 
        // but maybe keep it for safety or remove it later. 
        // Let's remove it to avoid confusion.
        Schema::table('card_users', function (Blueprint $table) {
            $table->dropColumn('notes');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('card_notes');
        
        Schema::table('card_users', function (Blueprint $table) {
            $table->text('notes')->nullable();
        });
    }
};
