<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Upload extends Model
{
    use HasFactory;

    // IZINKAN SEMUA KOLOM
    protected $guarded = [];

    protected $casts = [
        'is_backed_up' => 'boolean',
        'backup_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function card()
    {
        return $this->belongsTo(Card::class);
    }

    public function step()
    {
        return $this->belongsTo(Step::class);
    }
}