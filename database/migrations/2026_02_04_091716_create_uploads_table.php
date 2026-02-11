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
    Schema::create('uploads', function (Blueprint $table) {
        $table->id();
        $table->foreignId('card_id')->constrained()->onDelete('cascade');
        $table->foreignId('step_id')->constrained()->onDelete('cascade'); // Di step mana file ini diupload
        $table->foreignId('user_id')->constrained(); // Siapa yg upload
        $table->string('file_name');
        $table->string('drive_file_id'); // ID File di Google Drive
        $table->string('mime_type')->nullable();
        $table->string('webViewLink')->nullable(); // Link buka file
        $table->integer('version')->default(1);
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('uploads');
    }
};
