<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Task;
use App\Models\Card;
use App\Models\ActivityLog;
use App\Models\Step;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\PerformanceExport;

class PerformanceController extends Controller
{
    /**
     * Get performance data based on filters (shared between index and export)
     */
    private function getPerformanceData(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');
        $employeeId = $request->input('employee_id');
        $projectId = $request->input('project_id');

        // Date Range Logic
        if (!$startDate || !$endDate) {
            $startDate = Carbon::now()->startOfMonth()->toDateString();
            $endDate = Carbon::now()->endOfMonth()->toDateString();
        }

        // Completed step names (same as Employee Dashboard)
        $completedStepNames = ['Selesai', 'Done', 'Finish', 'Completed', 'Success'];

        // Get all employees (or filtered)
        $employeesQuery = User::where('role', 'employee');
        if ($employeeId) {
            $employeesQuery->where('id', $employeeId);
        }

        // Get all employees for dropdown (unfiltered)
        $allEmployees = User::where('role', 'employee')->select('id', 'name', 'avatar')->get();

        $employees = $employeesQuery->get()->map(function ($user) use ($startDate, $endDate, $projectId, $completedStepNames) {
            
            // === COMPLETED: hitung dari completed_step activity logs dalam date range ===
            $completedLogsQuery = ActivityLog::where('user_id', $user->id)
                ->where('action', 'completed_step')
                ->whereBetween('created_at', [$startDate, $endDate . ' 23:59:59']);

            if ($projectId) {
                $completedLogsQuery->whereHas('card', fn($q) => $q->where('task_id', $projectId));
            }

            $myCompletedTasks = (clone $completedLogsQuery)->count();

            // === PENDING: kartu ditugaskan ke user, di project aktif, belum selesai ===
            $myCardsQuery = Card::where(function($q) use ($user) {
                $q->where('assignee_id', $user->id)
                  ->orWhereHas('assignees', fn($sub) => $sub->where('users.id', $user->id));
            });

            if ($projectId) {
                $myCardsQuery->where('task_id', $projectId);
            }

            $myPendingTasks = (clone $myCardsQuery)
                ->whereHas('task', fn($t) => $t->where('status', 'active'))
                ->whereDoesntHave('step', fn($q) => $q->whereIn('name', $completedStepNames))
                ->count();

            // === PROJECTS: dari completed_step logs dalam date range ===
            $completedCardIds = (clone $completedLogsQuery)->pluck('card_id')->unique();
            $projectsInvolved = Card::whereIn('id', $completedCardIds)->pluck('task_id')->unique()->count();

            // Juga tambah projects dari pending
            $pendingProjects = (clone $myCardsQuery)
                ->whereHas('task', fn($t) => $t->where('status', 'active'))
                ->pluck('task_id')->unique();
            
            $allProjectIds = $pendingProjects->merge(
                Card::whereIn('id', $completedCardIds)->pluck('task_id')
            )->unique();

            return [
                'id' => $user->id,
                'name' => $user->name,
                'avatar' => $user->avatar,
                'tasks_pending' => $myPendingTasks,
                'tasks_completed' => $myCompletedTasks,
                'projects_involved' => $allProjectIds->count(),
            ];
        });

        // Activity Logs
        $activitiesQuery = ActivityLog::with(['user', 'card.task', 'card.step'])
            ->whereBetween('created_at', [$startDate, $endDate . ' 23:59:59'])
            ->latest();

        if ($employeeId) {
            $activitiesQuery->where('user_id', $employeeId);
        }

        if ($projectId) {
            $activitiesQuery->whereHas('card', function ($q) use ($projectId) {
                $q->where('task_id', $projectId);
            });
        }

        $activities = $activitiesQuery->take(50)->get()->map(function ($log) {
            return [
                'id' => $log->id,
                'user' => $log->user ? [
                    'name' => $log->user->name,
                    'avatar' => $log->user->avatar,
                ] : null,
                'action' => $log->action,
                'description' => $log->description,
                'created_at' => $log->created_at->diffForHumans(),
                'project_name' => $log->card && $log->card->task ? $log->card->task->name : 'Deleted Project',
                'card_title' => $log->card ? $log->card->title : 'Deleted Card',
            ];
        });

        // Projects for Filter
        $projects = Task::select('id', 'name')->orderBy('name')->get();

        // Build filter info text
        $filterParts = [];
        if ($employeeId) {
            $empName = $allEmployees->firstWhere('id', $employeeId);
            $filterParts[] = 'Karyawan: ' . ($empName ? $empName->name : 'Unknown');
        }
        if ($projectId) {
            $projName = $projects->firstWhere('id', $projectId);
            $filterParts[] = 'Project: ' . ($projName ? $projName->name : 'Unknown');
        }
        $filterInfo = implode(', ', $filterParts);

        return [
            'employees' => $employees,
            'allEmployees' => $allEmployees,
            'activities' => $activities,
            'projects' => $projects,
            'startDate' => $startDate,
            'endDate' => $endDate,
            'employeeId' => $employeeId,
            'projectId' => $projectId,
            'filterInfo' => $filterInfo,
            'period' => Carbon::parse($startDate)->format('d M Y') . ' - ' . Carbon::parse($endDate)->format('d M Y'),
        ];
    }

    public function index(Request $request)
    {
        $data = $this->getPerformanceData($request);

        return Inertia::render('Admin/Performance/Index', [
            'employees' => $data['employees'],
            'allEmployees' => $data['allEmployees'],
            'activities' => $data['activities'],
            'projects' => $data['projects'],
            'filters' => [
                'start_date' => $data['startDate'],
                'end_date' => $data['endDate'],
                'employee_id' => $data['employeeId'],
                'project_id' => $data['projectId'],
            ]
        ]);
    }

    public function export(Request $request)
    {
        $format = $request->input('format', 'excel');
        $data = $this->getPerformanceData($request);

        $totalPending = $data['employees']->sum('tasks_pending');
        $totalCompleted = $data['employees']->sum('tasks_completed');

        if ($format === 'pdf') {
            $pdf = Pdf::loadView('exports.performance-pdf', [
                'employees' => $data['employees']->toArray(),
                'activities' => $data['activities']->toArray(),
                'projects' => $data['projects'],
                'period' => $data['period'],
                'filterInfo' => $data['filterInfo'],
                'totalPending' => $totalPending,
                'totalCompleted' => $totalCompleted,
            ]);
            return $pdf->download('laporan-kinerja-' . now()->format('Y-m-d') . '.pdf');
        }

        // Excel
        $exportData = [
            'employees' => $data['employees']->toArray(),
            'activities' => $data['activities']->toArray(),
            'projects' => $data['projects']->toArray(),
            'period' => $data['period'],
        ];

        return Excel::download(
            new PerformanceExport($exportData),
            'laporan-kinerja-' . now()->format('Y-m-d') . '.xlsx'
        );
    }
}
