<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\fromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class DashboardExport implements WithMultipleSheets
{
    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function sheets(): array
    {
        return [
            new MetricsSheet($this->data['metrics'], $this->data['period']),
            new UserPerformanceSheet($this->data['charts']['userPerformance']),
            new ProjectStatusSheet($this->data['charts']['projectStatus']),
        ];
    }
}

class MetricsSheet implements fromArray, WithHeadings, WithTitle
{
    protected $metrics;
    protected $period;

    public function __construct($metrics, $period)
    {
        $this->metrics = $metrics;
        $this->period = $period;
    }

    public function array(): array
    {
        return [
            ['Periode', $this->period],
            ['Total Project', $this->metrics['totalProjects']],
            ['Active Projects', $this->metrics['activeProjects']],
            ['Completed Projects', $this->metrics['completedProjects']],
            ['Total Tasks', $this->metrics['totalTasks']],
            ['Stages Completed', $this->metrics['completedTasks']],
        ];
    }

    public function headings(): array
    {
        return ['Metric', 'Value'];
    }

    public function title(): string
    {
        return 'Overview';
    }
}

class UserPerformanceSheet implements fromArray, WithHeadings, WithTitle
{
    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function array(): array
    {
        return $this->data->map(function($item) {
            return [
                'Name' => $item['name'],
                'Stages Completed' => $item['completed']
            ];
        })->toArray();
    }

    public function headings(): array
    {
        return ['Employee Name', 'Stages Completed'];
    }

    public function title(): string
    {
        return 'Team Performance';
    }
}

class ProjectStatusSheet implements fromArray, WithHeadings, WithTitle
{
    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function array(): array
    {
        return $this->data->map(function($item) {
            return [
                'Status' => $item['status'],
                'Count' => $item['count']
            ];
        })->toArray();
    }

    public function headings(): array
    {
        return ['Status', 'Count'];
    }

    public function title(): string
    {
        return 'Project Status';
    }
}
