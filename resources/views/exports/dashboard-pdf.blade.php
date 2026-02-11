<!DOCTYPE html>
<html>
<head>
    <title>Laporan Dashboard - {{ $period }}</title>
    <style>
        body { font-family: sans-serif; }
        .header { text-align: center; margin-bottom: 20px; }
        .section { margin-bottom: 30px; }
        h2 { border-bottom: 2px solid #ddd; padding-bottom: 5px; color: #333; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .metrics-grid { display: table; width: 100%; margin-bottom: 20px; }
        .metric-box { display: table-cell; width: 33%; padding: 10px; background: #f9f9f9; border: 1px solid #eee; text-align: center; }
        .metric-value { font-size: 24px; font-weight: bold; color: #2563EB; }
        .metric-label { font-size: 12px; color: #666; text-transform: uppercase; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Laporan Overview Dashboard</h1>
        <p>Periode: {{ $period }}</p>
    </div>

    <div class="section">
        <h2>Ringkasan (Metrics)</h2>
        <div class="metrics-grid">
            <div class="metric-box">
                <div class="metric-value">{{ $metrics['totalProjects'] }}</div>
                <div class="metric-label">Total Project</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ $metrics['activeProjects'] }}</div>
                <div class="metric-label">Active Projects</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ $metrics['completedProjects'] }}</div>
                <div class="metric-label">Completed Projects</div>
            </div>
        </div>
        <div class="metrics-grid" style="margin-top: 10px;">
            <div class="metric-box">
                <div class="metric-value">{{ $metrics['totalTasks'] }}</div>
                <div class="metric-label">Total Tasks</div>
            </div>
            <div class="metric-box">
                <div class="metric-value">{{ $metrics['completedTasks'] }}</div>
                <div class="metric-label">Stages Completed</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Performa Tim (Top Employees)</h2>
        <table>
            <thead>
                <tr>
                    <th>Nama Karyawan</th>
                    <th>Tahapan Diselesaikan</th>
                </tr>
            </thead>
            <tbody>
                @foreach($charts['userPerformance'] as $user)
                <tr>
                    <td>{{ $user['name'] }}</td>
                    <td>{{ $user['completed'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>Distribusi Status Project</h2>
        <table>
            <thead>
                <tr>
                    <th>Status</th>
                    <th>Jumlah</th>
                </tr>
            </thead>
            <tbody>
                @foreach($charts['projectStatus'] as $status)
                <tr>
                    <td>{{ ucfirst($status['status']) }}</td>
                    <td>{{ $status['count'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>Tren Penyelesaian (Harian)</h2>
        <table>
            <thead>
                <tr>
                    <th>Tanggal</th>
                    <th>Jumlah Selesai</th>
                </tr>
            </thead>
            <tbody>
                @foreach($charts['dailyCompletion'] as $day)
                <tr>
                    <td>{{ $day['date'] }}</td>
                    <td>{{ $day['count'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
</body>
</html>
