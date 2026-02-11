<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('project_files', function (Blueprint $table) {
            $table->id();
            $table->foreignId('task_id')->constrained()->onDelete('cascade');
            $table->foreignId('uploaded_by')->constrained('users')->onDelete('cascade');
            $table->string('original_name');         // Nama asli file
            $table->string('file_name')->nullable(); // Nama file di storage (null jika link)
            $table->string('file_path')->nullable(); // Path di storage (null jika link)
            $table->string('mime_type')->nullable();
            $table->bigInteger('size')->default(0);
            $table->enum('type', ['file', 'link'])->default('file');
            $table->string('url')->nullable();       // URL link GDrive / external
            $table->text('description')->nullable();  // Catatan opsional
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('project_files');
    }
};
