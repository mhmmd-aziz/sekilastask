<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Step extends Model
{
    use HasFactory;
    protected $guarded = [];

    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }

    // Relasi ke User (Default Assignee)
    public function defaultAssignee()
    {
        return $this->belongsTo(User::class, 'default_assignee_id');
    }

    // Relasi Banyak Assignee (Many-to-Many)
    public function defaultAssignees()
    {
        return $this->belongsToMany(User::class, 'step_assignees', 'step_id', 'user_id');
    }
}