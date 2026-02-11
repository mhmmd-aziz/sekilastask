<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Card extends Model
{
    use HasFactory, HasUuids;

    // IZINKAN SEMUA KOLOM DIISI
    protected $guarded = [];

    public function getRouteKeyName()
    {
        return 'uuid';
    }

    public function uniqueIds()
    {
        return ['uuid'];
    }

    protected $casts = [
        'due_date' => 'date',
        'start_date' => 'date',
    ]; 

    // ATAU JIKA MAU MANUAL, PASTIKAN 'result_link' ADA DI SINI:
    // protected $fillable = [
    //     'task_id', 'step_id', 'title', 'description', 
    //     'assignee_id', 'due_date', 'ref_link', 'result_link', // <--- PENTING
    //     'revision_notes'
    // ];

    // Relasi ke User (PIC)
    // Relasi ke User (PIC Utama - Backward Compatibility)
    public function assignee()
    {
        return $this->belongsTo(User::class, 'assignee_id');
    }

    // Relasi ke User (Banyak PIC)
    public function assignees()
    {
        return $this->belongsToMany(User::class, 'card_users')->withPivot(['status', 'completed_at'])->withTimestamps();
    }

    // Relasi ke Step (Kolom)
    public function step()
    {
        return $this->belongsTo(Step::class);
    }

    // Relasi ke Project (Task)
    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    // Relasi ke Uploads (File Hasil)
    public function uploads()
    {
        return $this->hasMany(Upload::class)->latest(); // Urutkan terbaru
    }

    // Relasi ke Log Aktivitas
    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class)->latest();
    }

    // Relasi ke Notes (Persistent)
    public function notes()
    {
        return $this->hasMany(CardNote::class)->latest();
    }

    // Relasi ke Planning
    public function assignments()
    {
        return $this->hasMany(CardAssignment::class);
    }
}