<!DOCTYPE html>
<html>
<head>
    <title>Laporan Kinerja Karyawan - {{ $period }}</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; color: #333; }
        .header { text-align: center; margin-bottom: 25px; border-bottom: 3px solid #2563EB; padding-bottom: 15px; }
        .header h1 { color: #2563EB; margin-bottom: 5px; }
        .header p { color: #666; margin: 3px 0; }
        .section { margin-bottom: 25px; }
        h2 { border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; color: #1f2937; font-size: 16px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #d1d5db; padding: 8px 10px; text-align: left; }
        th { background-color: #2563EB; color: white; font-size: 11px; text-transform: uppercase; }
        tr:nth-child(even) { background-color: #f9fafb; }
        .metrics-grid { display: table; width: 100%; margin-bottom: 15px; }
        .metric-box { display: table-cell; width: 25%; padding: 12px; background: #f9fafb; border: 1px solid #e5e7eb; text-align: center; }
        .metric-value { font-size: 28px; font-weight: bold; color: #2563EB; }
        .metric-label { font-size: 10px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; }
        .filter-info { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 4px; padding: 8px 12px; margin-bottom: 15px; font-size: 11px; color: #1e40af; }
        .footer { text-align: center; font-size: 10px; color: #9ca3af; margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Laporan Kinerja Karyawan</h1>
        <p>Periode: {{ $period }}</p>
    </div>

    @if(!empty($filterInfo))
    <div class="filter-info">
        <strong>Filter aktif:</strong> {{ $filterInfo }}
    </div>
    @endif

    <div class="section">
        <h2>Ringkasan</h2>
        <div class="metrics-grid">
            <div class="metric-box">
                <div class="metric-value">{{ $totalPending }}</div>
                <div class="metric-label">Tugas Pending</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ $totalCompleted }}</div>
                <div class="metric-label">Tugas Selesai</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ count($employees) }}</div>
                <div class="metric-label">Karyawan</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ count($projects) }}</div>
                <div class="metric-label">Total Project</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Performa Karyawan</h2>
        <table>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Nama Karyawan</th>
                    <th style="text-align:center;">Pending</th>
                    <th style="text-align:center;">Selesai</th>
                    <th style="text-align:center;">Project Terlibat</th>
                </tr>
            </thead>
            <tbody>
                @foreach($employees as $index => $emp)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $emp['name'] }}</td>
                    <td style="text-align:center;">{{ $emp['tasks_pending'] }}</td>
                    <td style="text-align:center;">{{ $emp['tasks_completed'] }}</td>
                    <td style="text-align:center;">{{ $emp['projects_involved'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    @if(count($activities) > 0)
    <div class="section">
        <h2>Log Aktivitas ({{ count($activities) }} terakhir)</h2>
        <table>
            <thead>
                <tr>
                    <th>Karyawan</th>
                    <th>Aksi</th>
                    <th>Project</th>
                    <th>Kartu</th>
                    <th>Waktu</th>
                </tr>
            </thead>
            <tbody>
                @foreach($activities as $act)
                <tr>
                    <td>{{ $act['user']['name'] ?? 'Unknown' }}</td>
                    <td>{{ $act['action'] }}</td>
                    <td>{{ $act['project_name'] }}</td>
                    <td>{{ $act['card_title'] }}</td>
                    <td>{{ $act['created_at'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    @endif

    <div class="footer">
        <p>Digenerate pada {{ now()->format('d M Y, H:i') }} — Sekilas Creative Agency</p>
    </div>
</body>
</html>
