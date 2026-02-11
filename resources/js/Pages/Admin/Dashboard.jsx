import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    LayoutGrid, CheckCircle, TrendingUp, Users, Download,
    Calendar, CheckSquare, Activity, Server, Loader2
} from 'lucide-react';
import Swal from 'sweetalert2';
import ReactLoading from 'react-loading';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import Dropdown from '@/Components/Dropdown';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Dashboard({ metrics, charts, filters }) {

    const [backupState, setBackupState] = React.useState({ running: false, progress: 0, total: 0, current_file: '' });
    const [isBackupLoading, setIsBackupLoading] = React.useState(false);
    const [successModal, setSuccessModal] = React.useState({ show: false, link: null });

    // Polling Backup Status
    React.useEffect(() => {
        let interval;
        const checkStatus = async () => {
            try {
                const res = await window.axios.get(route('backup.status'));
                const data = res.data;

                if (data.running) {
                    setBackupState(data);
                    setIsBackupLoading(true);
                    return true; // Indicate that backup is still running
                } else {
                    if (isBackupLoading) {
                        setIsBackupLoading(false);
                        setBackupState({ running: false, progress: 0, total: 0, current_file: '' });

                        // Clear interval if it exists
                        if (intervalId) {
                            clearInterval(intervalId);
                            setIntervalId(null);
                        }

                        // Show Success Modal instead of Alert
                        if (data.last_link) {
                            setSuccessModal({ show: true, link: data.last_link });
                        } else {
                            Swal.fire({
                                icon: 'success',
                                title: 'Backup Selesai!',
                                text: 'Semua file aman di Google Drive.',
                                confirmButtonColor: '#2563EB',
                            }).then(() => {
                                router.reload();
                            });
                        }
                    }
                    return false;
                }
            } catch (e) {
                console.error("Backup check error", e);
            }
        };

        checkStatus();
        interval = setInterval(checkStatus, 3000);

        return () => clearInterval(interval);
    }, [isBackupLoading]);

    const handleFilterChange = (e) => {
        router.get(route('dashboard'), { range: e.target.value }, { preserveState: true });
    };

    const handleExport = () => {
        router.get(route('dashboard'), { export: 'excel' });
    };

    const handleBackup = () => {
        Swal.fire({
            title: 'Jalankan Backup?',
            text: "Semua file baru akan diupload ke Google Drive.",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#2563EB',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Backup Sekarang!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                // Trigger via API endpoint
                router.post(route('backup.run'), {}, {
                    preserveScroll: true,
                    onSuccess: () => {
                        setIsBackupLoading(true); // Trigger polling UI immediately
                    }
                });
            }
        });
    };

    return (
        <AppLayout header="Analytics & Laporan">
            <Head title="Dashboard Analytics" />

            <div className="max-w-7xl mx-auto space-y-8">

                {/* --- HEADER CONTROLS --- */}
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                        <div className="flex items-center gap-2">
                            <Calendar className="text-brand-500" size={20} />
                            <span className="text-gray-600 dark:text-gray-300 font-medium text-sm">Periode:</span>
                            <select
                                value={filters.range}
                                onChange={handleFilterChange}
                                className="text-sm border-gray-200 dark:border-gray-600 rounded-lg focus:ring-brand-500 dark:bg-gray-900 dark:text-white"
                            >
                                <option value="week">7 Hari Terakhir</option>
                                <option value="month">Bulan Ini</option>
                                <option value="year">Tahun Ini</option>
                                <option value="custom">Custom Range</option>
                            </select>
                        </div>

                        {filters.range === 'custom' && (
                            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-300">
                                <input
                                    type="date"
                                    value={filters.startDate}
                                    onChange={(e) => router.get(route('dashboard'), { ...filters, range: 'custom', startDate: e.target.value }, { preserveState: true })}
                                    className="text-sm border-gray-200 dark:border-gray-600 rounded-lg focus:ring-brand-500 dark:bg-gray-900 dark:text-white"
                                />
                                <span className="text-gray-400">-</span>
                                <input
                                    type="date"
                                    value={filters.endDate}
                                    onChange={(e) => router.get(route('dashboard'), { ...filters, range: 'custom', endDate: e.target.value }, { preserveState: true })}
                                    className="text-sm border-gray-200 dark:border-gray-600 rounded-lg focus:ring-brand-500 dark:bg-gray-900 dark:text-white"
                                />
                            </div>
                        )}
                        {!['custom'].includes(filters.range) && (
                            <span className="text-xs text-gray-400 hidden md:inline">({filters.startDate} - {filters.endDate})</span>
                        )}
                    </div>

                    <div className="flex gap-2 w-full md:w-auto justify-end">
                        {isBackupLoading ? (
                            <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold shadow-sm min-w-[240px]">
                                <div className="w-full">
                                    <div className="flex justify-between text-xs mb-1">
                                        <div className="flex items-center gap-2 overflow-hidden">
                                            <ReactLoading type="spin" color="#2563EB" height={16} width={16} />
                                            <span className="truncate max-w-[120px]" title={backupState.current_file}>
                                                {backupState.current_file || 'Processing...'}
                                            </span>
                                        </div>
                                        <span>{backupState.progress} / {backupState.total}</span>
                                    </div>
                                    <div className="w-full bg-blue-200 rounded-full h-2.5 overflow-hidden">
                                        <div
                                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 relative"
                                            style={{ width: `${(backupState.progress / Math.max(backupState.total, 1)) * 100}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/30 animate-pulse w-full h-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={handleBackup}
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition shadow-lg shadow-blue-500/20"
                            >
                                <Server size={16} /> Backup
                            </button>
                        )}

                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition shadow-lg shadow-green-500/20"
                                >
                                    <Download size={16} /> Export
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content>
                                <a
                                    href={route('dashboard', { ...filters, export: 'true', format: 'excel' })}
                                    className="block w-full px-4 py-2 text-start text-sm leading-5 text-gray-700 transition duration-150 ease-in-out hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                                >
                                    Excel (.xlsx)
                                </a>
                                <a
                                    href={route('dashboard', { ...filters, export: 'true', format: 'pdf' })}
                                    className="block w-full px-4 py-2 text-start text-sm leading-5 text-gray-700 transition duration-150 ease-in-out hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                                >
                                    PDF Document (.pdf)
                                </a>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </div>

                {/* --- METRICS ROW --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard
                        title="Total Project"
                        value={metrics.totalProjects}
                        sub={`${metrics.activeProjects} Aktif`}
                        icon={<LayoutGrid size={24} />}
                        color="bg-brand-500"
                    />
                    <MetricCard
                        title="Total Tugas"
                        value={metrics.totalTasks}
                        sub={`${filters.startDate} - ${filters.endDate}`}
                        icon={<CheckSquare size={24} />}
                        color="bg-purple-500"
                    />
                    <MetricCard
                        title="Tahapan Selesai"
                        value={metrics.completedTasks}
                        sub={`${filters.startDate} - ${filters.endDate}`}
                        icon={<CheckCircle size={24} />}
                        color="bg-emerald-500"
                    />
                    <MetricCard
                        title="Project Selesai"
                        value={metrics.completedProjects}
                        sub={`${filters.startDate} - ${filters.endDate}`}
                        icon={<CheckCircle size={24} />}
                        color="bg-green-500"
                    />
                </div>

                {/* --- CHARTS ROW 1 --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Task Completion Trend */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                            <TrendingUp className="text-brand-500" size={20} /> Tren Penyelesaian Tugas
                        </h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={charts.dailyCompletion}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
                                    <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    />
                                    <Line type="monotone" dataKey="count" stroke="#6366F1" strokeWidth={3} dot={{ r: 4, fill: '#6366F1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Project Status Pie Chart */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Status Project</h3>
                        <div className="h-64 flex justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={charts.projectStatus}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="count"
                                        nameKey="status"
                                    >
                                        {charts.projectStatus.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* --- USER PERFORMANCE --- */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                        <Users className="text-brand-500" size={20} /> Performa Tim (Top Employees)
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={charts.userPerformance}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B7280' }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px' }} formatter={(value) => [`${value} Tahapan`, 'Selesai']} />
                                <Bar dataKey="completed" fill="#8B5CF6" radius={[6, 6, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
            {/* Success Modal */}
            {
                successModal.show && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in duration-200">
                        <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl scale-100 transform transition-all">
                            <div className="flex justify-center mb-4">
                                <div className="bg-green-100 p-3 rounded-full">
                                    <CheckCircle size={48} className="text-green-600" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-center text-gray-800 mb-2">Backup Berhasil!</h3>
                            <p className="text-gray-600 text-center mb-6">
                                Semua file telah berhasil diunggah ke Google Drive.
                            </p>

                            <div className="flex flex-col gap-3">
                                <a
                                    href={successModal.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 bg-blue-50 text-blue-700 font-bold py-3 rounded-xl border border-blue-200 hover:bg-blue-100 transition"
                                >
                                    <LayoutGrid size={20} /> Lihat di Google Drive
                                </a>
                                <button
                                    onClick={() => {
                                        setSuccessModal({ show: false, link: null });
                                        router.reload();
                                    }}
                                    className="text-gray-500 font-medium py-2 hover:text-gray-700 transition"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
        </AppLayout >
    );
}

function MetricCard({ title, value, sub, icon, color }) {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
                <h3 className="text-3xl font-extrabold text-gray-800 dark:text-white">{value}</h3>
                <p className="text-xs font-semibold text-emerald-500 mt-2 flex items-center gap-1">
                    <TrendingUp size={12} /> {sub}
                </p>
            </div>
            <div className={`p-3 rounded-xl text-white shadow-lg shadow-gray-200 dark:shadow-none ${color}`}>
                {icon}
            </div>
        </div>
    );
}