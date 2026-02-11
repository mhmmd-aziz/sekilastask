<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Task extends Model
{
    use HasFactory, HasUuids;
    
    public function getRouteKeyName()
    {
        return 'uuid';
    }

    public function uniqueIds()
    {
        return ['uuid'];
    }

    // IZINKAN SEMUA KOLOM DIISI
    protected $guarded = [];

    protected $casts = [
        'deadline' => 'date',
    ];

    // Relasi ke Steps
    public function steps()
    {
        return $this->hasMany(Step::class);
    }

    // Relasi ke Cards (Lewat Steps)
    public function cards()
    {
        return $this->hasManyThrough(Card::class, Step::class);
    }

    // Relasi ke Project Files (Schedule)
    public function projectFiles()
    {
        return $this->hasMany(ProjectFile::class)->orderBy('created_at', 'desc');
    }

    protected $appends = ['progress'];

    public function getProgressAttribute()
    {
        // 1. Jika Project Status = Completed, Force 100%
        if ($this->status === 'completed') {
            return 100;
        }

        $totalCards = $this->cards()->count();
        if ($totalCards === 0) return 0;

        // Granular Progress Calculation
        try {
            $minSeq = $this->steps()->min('sequence') ?? 0;
            $maxSeq = $this->steps()->max('sequence') ?? 1;
            $range = $maxSeq - $minSeq;
            if ($range <= 0) $range = 1;

            $totalProgress = 0;
            
            // Eager load steps to avoid N+1
            $cards = $this->cards()->with('step')->get();
            $completedNames = ['Selesai', 'Done', 'Finish', 'Completed', 'Success'];

            foreach ($cards as $card) {
                if (!$card->step) continue;

                // 2. Logic "Selesai" berdasarkan Nama Step
                if (in_array($card->step->name, $completedNames)) {
                    $totalProgress += 100;
                    continue;
                }

                $currentSeq = $card->step->sequence - $minSeq;
                $percent = ($currentSeq / $range) * 100;
                
                // Cap progress at 90% for active tasks to clearly distinguish from "Done" (100%)
                $progress = min(90, max(0, $percent));
                $totalProgress += $progress;
            }

            return round($totalProgress / $totalCards);

        } catch (\Exception $e) {
            // Fallback
            $completedCards = $this->cards()->whereHas('step', function ($q) {
                $q->whereIn('name', ['Selesai', 'Done', 'Finish', 'Completed', 'Success']);
            })->count();
            return round(($completedCards / $totalCards) * 100);
        }
    }
}