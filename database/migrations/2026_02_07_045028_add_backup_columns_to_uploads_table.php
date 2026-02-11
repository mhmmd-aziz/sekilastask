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
        Schema::table('uploads', function (Blueprint $table) {
            $table->boolean('is_backed_up')->default(false);
            $table->timestamp('backup_at')->nullable();
            $table->string('drive_web_view_link')->nullable();
            $table->bigInteger('file_size')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('uploads', function (Blueprint $table) {
            $table->dropColumn(['is_backed_up', 'backup_at', 'drive_web_view_link', 'file_size']);
        });
    }
};
