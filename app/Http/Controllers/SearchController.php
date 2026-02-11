<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Card;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->input('q');

        // If no query, return empty view
        if (!$query) {
             return \Inertia\Inertia::render('Search/Index', [
                'query' => '',
                'results' => []
            ]);
        }

        // 1. Search Projects (Tasks table)
        // Search by name or description
        $projects = Task::where('name', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->select('id', 'uuid', 'name', 'status', 'description', 'updated_at')
            ->latest('updated_at')
            ->get()
            ->map(function ($project) {
                return [
                    'type' => 'project',
                    'id' => $project->uuid,
                    'title' => $project->name,
                    'subtitle' => 'Project • ' . ucfirst($project->status),
                    'description' => \Illuminate\Support\Str::limit($project->description, 100),
                    'date' => $project->updated_at->format('d M Y'),
                    'url' => route('tasks.show', $project->uuid)
                ];
            });

        // 2. Search Cards (Tasks inside projects)
        $cards = Card::where('title', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->with('task:id,uuid,name')
            ->latest('updated_at')
            ->get()
            ->map(function ($card) {
                return [
                    'type' => 'card',
                    'id' => $card->id,
                    'title' => $card->title,
                    'subtitle' => 'Tugas di ' . ($card->task->name ?? 'Unknown Project'),
                    'description' => \Illuminate\Support\Str::limit(strip_tags($card->description), 100),
                    'date' => $card->updated_at->format('d M Y'),
                    'url' => route('tasks.show', $card->task->uuid ?? '#')
                ];
            });

        return \Inertia\Inertia::render('Search/Index', [
            'query' => $query,
            'results' => $projects->merge($cards)->values()
        ]);
    }
}
