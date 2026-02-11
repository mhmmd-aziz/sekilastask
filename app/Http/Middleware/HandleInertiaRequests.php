<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
{
    // Logika mengambil menu project berdasarkan role
    $projectsMenu = [];
    
    if ($user = $request->user()) {
        if ($user->role === 'admin') {
            // Admin lihat 5 project terakhir
            $projectsMenu = \App\Models\Task::select('id', 'uuid', 'name')
                ->latest()
                ->take(5)
                ->get();
        } else {
            // Karyawan lihat project yang dia terlibat (Current + History)
            $touchedCardIds = \App\Models\ActivityLog::where('user_id', $user->id)->pluck('card_id')->unique();
            $touchedTaskIds = \App\Models\Card::whereIn('id', $touchedCardIds)->pluck('task_id')->unique();
            
            $currentTaskIds = \App\Models\Task::whereHas('steps.cards', function($q) use ($user) {
                $q->where('assignee_id', $user->id)
                  ->orWhereHas('assignees', function($sub) use ($user) {
                      $sub->where('users.id', $user->id);
                  });
            })->pluck('id');

            $allTaskIds = $touchedTaskIds->merge($currentTaskIds)->unique();

            $projectsMenu = \App\Models\Task::whereIn('id', $allTaskIds)
                ->select('id', 'uuid', 'name')
                ->latest()
                ->take(5)
                ->get();
        }
    }

    return [
        ...parent::share($request),
        'auth' => [
            'user' => $request->user(),
        ],
        'flash' => [
            'success' => fn () => $request->session()->get('success'),
            'error' => fn () => $request->session()->get('error'),
        ],
        // Kirim data menu ke frontend
        'projects_menu' => $projectsMenu, 
    ];
}
}
