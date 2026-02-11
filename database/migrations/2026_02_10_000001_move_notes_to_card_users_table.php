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
        // 1. Add notes to card_users pivot
        Schema::table('card_users', function (Blueprint $table) {
            $table->text('notes')->nullable()->after('status');
        });

        // 2. Drop notes from cards table
        Schema::table('cards', function (Blueprint $table) {
            $table->dropColumn('notes');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('card_users', function (Blueprint $table) {
            $table->dropColumn('notes');
        });

        Schema::table('cards', function (Blueprint $table) {
            $table->text('notes')->nullable();
        });
    }
};
