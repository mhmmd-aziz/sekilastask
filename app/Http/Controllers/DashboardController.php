<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Card;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\DashboardExport;

class DashboardController extends Controller
{
    public function index(Request $request) 
    {
        $range = $request->input('range', 'month');
        $customStart = $request->input('startDate');
        $customEnd = $request->input('endDate');

        if ($request->has('export')) {
            return $this->export($request);
        }

        // Determine Date Range
        if ($range === 'custom' && $customStart && $customEnd) {
            $startDate = Carbon::parse($customStart)->startOfDay();
            $endDate = Carbon::parse($customEnd)->endOfDay();
        } elseif ($range === 'week') {
            $startDate = Carbon::now()->startOfWeek();
            $endDate = Carbon::now()->endOfWeek();
        } elseif ($range === 'year') {
            $startDate = Carbon::now()->startOfYear();
            $endDate = Carbon::now()->endOfYear();
        } else { // default: month
            $startDate = Carbon::now()->startOfMonth();
            $endDate = Carbon::now()->endOfMonth();
        }

        $data = $this->getDashboardData($startDate, $endDate);

        return Inertia::render('Admin/Dashboard', [
            'metrics' => $data['metrics'],
            'charts' => $data['charts'],
            'filters' => [
                'range' => $range,
                'startDate' => $startDate->format('Y-m-d'),
                'endDate' => $endDate->format('Y-m-d')
            ]
        ]);
    }

    public function export(Request $request)
    {
        $range = $request->input('range', 'month');
        $customStart = $request->input('startDate');
        $customEnd = $request->input('endDate');
        $format = $request->input('format', 'excel'); // excel or pdf

        if ($range === 'custom' && $customStart && $customEnd) {
            $startDate = Carbon::parse($customStart)->startOfDay();
            $endDate = Carbon::parse($customEnd)->endOfDay();
        } elseif ($range === 'week') {
            $startDate = Carbon::now()->startOfWeek();
            $endDate = Carbon::now()->endOfWeek();
        } elseif ($range === 'year') {
            $startDate = Carbon::now()->startOfYear();
            $endDate = Carbon::now()->endOfYear();
        } else {
            $startDate = Carbon::now()->startOfMonth();
            $endDate = Carbon::now()->endOfMonth();
        }

        $data = $this->getDashboardData($startDate, $endDate);
        $data['period'] = $startDate->format('d M Y') . ' - ' . $endDate->format('d M Y');

        if ($format === 'pdf') {
            $pdf = Pdf::loadView('exports.dashboard-pdf', $data);
            return $pdf->download('laporan-dashboard-' . now()->format('Y-m-d') . '.pdf');
        } else {
            return Excel::download(new DashboardExport($data), 'laporan-dashboard-' . now()->format('Y-m-d') . '.xlsx');
        }
    }

    private function getDashboardData($startDate, $endDate)
    {
        // --- METRICS (ALL FILTERED BY DATE RANGE) ---
        $totalProjects = Task::whereBetween('created_at', [$startDate, $endDate])->count();
        $activeProjects = Task::where('status', 'active')
            ->whereBetween('created_at', [$startDate, $endDate])->count();
        $completedProjects = Task::where('status', 'completed')
            ->whereBetween('updated_at', [$startDate, $endDate])->count();
        
        $totalTasks = Card::whereBetween('created_at', [$startDate, $endDate])->count();

        // Completed stages: count completed_step activity logs in date range
        $completedStages = \App\Models\ActivityLog::where('action', 'completed_step')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        // --- CHARTS ---
        
        // 1. Task Completion Trend (already filtered - keep as is)
        $completionStepNames = ['Selesai', 'Done', 'Finish', 'Completed', 'Success'];
        $rawCompletionData = Card::whereHas('step', fn($q) => $q->whereIn('name', $completionStepNames))
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->selectRaw('DATE(updated_at) as date, COUNT(*) as count')
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->pluck('count', 'date');

        $dailyCompletion = collect();
        $current = $startDate->copy();
        while ($current <= $endDate) {
            $dateStr = $current->format('Y-m-d');
            $dailyCompletion->push([
                'date' => $current->format('d M'),
                'count' => $rawCompletionData[$dateStr] ?? 0
            ]);
            $current->addDay();
        }

        // 2. User Performance — count completed_step logs in date range per user
        $userPerformance = \App\Models\ActivityLog::where('action', 'completed_step')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->select('user_id', DB::raw('COUNT(*) as completed_count'))
            ->groupBy('user_id')
            ->with(['user' => function($q) {
                $q->select('id', 'name', 'avatar'); 
            }])
            ->orderByDesc('completed_count')
            ->take(10)
            ->get()
            ->map(function ($log) {
                return [
                    'name' => $log->user ? $log->user->name : 'User ' . $log->user_id,
                    'avatar' => $log->user ? $log->user->avatar : null,
                    'completed' => (int) $log->completed_count
                ];
            })
            ->values();

        // 3. Project Status (filtered by date range)
        $projectStatus = Task::whereBetween('created_at', [$startDate, $endDate])
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->get();

        return [
            'metrics' => [
                'totalProjects' => $totalProjects,
                'activeProjects' => $activeProjects,
                'completedProjects' => $completedProjects,
                'totalTasks' => $totalTasks,
                'completedTasks' => $completedStages,
            ],
            'charts' => [
                'dailyCompletion' => $dailyCompletion,
                'userPerformance' => $userPerformance,
                'projectStatus' => $projectStatus
            ]
        ];
    }
}
