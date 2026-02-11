<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class PerformanceExport implements WithMultipleSheets
{
    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function sheets(): array
    {
        return [
            new PerformanceOverviewSheet($this->data),
            new PerformanceEmployeeSheet($this->data['employees']),
            new PerformanceActivitySheet($this->data['activities']),
        ];
    }
}

class PerformanceOverviewSheet implements FromArray, WithHeadings, WithTitle
{
    protected $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function array(): array
    {
        $totalPending = collect($this->data['employees'])->sum('tasks_pending');
        $totalCompleted = collect($this->data['employees'])->sum('tasks_completed');
        $employeeCount = count($this->data['employees']);

        return [
            ['Periode', $this->data['period']],
            ['Total Tugas Pending', $totalPending],
            ['Total Tugas Selesai', $totalCompleted],
            ['Jumlah Karyawan', $employeeCount],
            ['Total Project', count($this->data['projects'])],
        ];
    }

    public function headings(): array
    {
        return ['Metrik', 'Nilai'];
    }

    public function title(): string
    {
        return 'Ringkasan';
    }
}

class PerformanceEmployeeSheet implements FromArray, WithHeadings, WithTitle
{
    protected $employees;

    public function __construct($employees)
    {
        $this->employees = $employees;
    }

    public function array(): array
    {
        return collect($this->employees)->map(function ($emp) {
            return [
                $emp['name'],
                $emp['tasks_pending'],
                $emp['tasks_completed'],
                $emp['projects_involved'],
            ];
        })->toArray();
    }

    public function headings(): array
    {
        return ['Nama Karyawan', 'Pending', 'Selesai', 'Project Terlibat'];
    }

    public function title(): string
    {
        return 'Performa Karyawan';
    }
}

class PerformanceActivitySheet implements FromArray, WithHeadings, WithTitle
{
    protected $activities;

    public function __construct($activities)
    {
        $this->activities = $activities;
    }

    public function array(): array
    {
        return collect($this->activities)->map(function ($act) {
            return [
                $act['user']['name'] ?? 'Unknown',
                $act['action'],
                $act['description'] ?? '-',
                $act['project_name'],
                $act['card_title'],
                $act['created_at'],
            ];
        })->toArray();
    }

    public function headings(): array
    {
        return ['Karyawan', 'Aksi', 'Deskripsi', 'Project', 'Kartu', 'Waktu'];
    }

    public function title(): string
    {
        return 'Log Aktivitas';
    }
}
