import React, { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, router } from '@inertiajs/react';
import {
    Users, Briefcase, CheckCircle, Search,
    Calendar as CalendarIcon, RefreshCw,
    TrendingUp, Activity, Clock,
    FileSpreadsheet, FileText, Download
} from 'lucide-react';

// Simple date formatter
function formatDateID(dateStr) {
    if (!dateStr) return '-';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const d = new Date(dateStr);
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export default function PerformanceIndex({ employees, allEmployees, activities, projects, filters }) {
    const [startDate, setStartDate] = useState(filters.start_date);
    const [endDate, setEndDate] = useState(filters.end_date);
    const [selectedEmployee, setSelectedEmployee] = useState(filters.employee_id || '');
    const [selectedProject, setSelectedProject] = useState(filters.project_id || '');
    const [isLoading, setIsLoading] = useState(false);

    // Stats
    const totalTasksCompleted = employees.reduce((acc, emp) => acc + emp.tasks_completed, 0);
    const totalTasksPending = employees.reduce((acc, emp) => acc + emp.tasks_pending, 0);
    const totalProjectsActive = projects.length;
    const activeEmployees = employees.length;

    // Quick date presets
    const setPreset = (preset) => {
        const now = new Date();
        let start, end;
        if (preset === 'week') {
            const day = now.getDay();
            start = new Date(now);
            start.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
            end = new Date(now);
        } else if (preset === 'month') {
            start = new Date(now.getFullYear(), now.getMonth(), 1);
            end = new Date(now);
        } else if (preset === 'all') {
            start = new Date('2020-01-01');
            end = new Date(now);
        }
        const s = start.toISOString().split('T')[0];
        const e = end.toISOString().split('T')[0];
        setStartDate(s);
        setEndDate(e);
        applyFilter(s, e, selectedEmployee, selectedProject);
    };

    const getFilterParams = (sd, ed, emp, proj) => {
        const params = {};
        params.start_date = sd || startDate;
        params.end_date = ed || endDate;
        if ((emp !== undefined ? emp : selectedEmployee)) params.employee_id = emp !== undefined ? emp : selectedEmployee;
        if ((proj !== undefined ? proj : selectedProject)) params.project_id = proj !== undefined ? proj : selectedProject;
        return params;
    };

    const applyFilter = (sd, ed, emp, proj) => {
        setIsLoading(true);
        router.get(route('performance.index'), getFilterParams(sd, ed, emp, proj), {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsLoading(false)
        });
    };

    const handleApply = () => applyFilter(startDate, endDate, selectedEmployee, selectedProject);

    const handleExport = (format) => {
        const params = getFilterParams(startDate, endDate, selectedEmployee, selectedProject);
        params.format = format;
        const queryString = new URLSearchParams(params).toString();
        window.location.href = route('performance.export') + '?' + queryString;
    };

    return (
        <AppLayout header={
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="font-bold text-xl text-gray-800 dark:text-gray-200 leading-tight flex items-center gap-2">
                    <TrendingUp className="text-brand-600" /> Dashboard Kinerja
                </h2>
                {/* Export Buttons */}
                <div className="flex gap-2">
                    <button
                        onClick={() => handleExport('excel')}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg shadow-sm transition"
                    >
                        <FileSpreadsheet size={14} /> Excel
                    </button>
                    <button
                        onClick={() => handleExport('pdf')}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-sm transition"
                    >
                        <FileText size={14} /> PDF
                    </button>
                </div>
            </div>
        }>
            <Head title="Kinerja Karyawan" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Filter Bar */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex flex-wrap items-end gap-4">
                            {/* Date Range */}
                            <div className="flex items-center gap-2">
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Dari</label>
                                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-900 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                                        <CalendarIcon size={14} className="text-gray-400 dark:text-gray-500" />
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="bg-transparent text-xs font-semibold border-none p-0 focus:ring-0 text-gray-700 dark:text-gray-300 w-28"
                                        />
                                    </div>
                                </div>
                                <span className="text-gray-300 dark:text-gray-600 mt-5">—</span>
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Sampai</label>
                                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-900 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                                        <CalendarIcon size={14} className="text-gray-400 dark:text-gray-500" />
                                        <input
                                            type="date"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            className="bg-transparent text-xs font-semibold border-none p-0 focus:ring-0 text-gray-700 dark:text-gray-300 w-28"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Quick Presets */}
                            <div className="flex gap-1">
                                <button onClick={() => setPreset('week')} className="px-3 py-2 text-[10px] font-bold uppercase bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-600 dark:hover:text-brand-400 transition">Minggu Ini</button>
                                <button onClick={() => setPreset('month')} className="px-3 py-2 text-[10px] font-bold uppercase bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-600 dark:hover:text-brand-400 transition">Bulan Ini</button>
                                <button onClick={() => setPreset('all')} className="px-3 py-2 text-[10px] font-bold uppercase bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-600 dark:hover:text-brand-400 transition">Semua</button>
                            </div>

                            {/* Employee Filter */}
                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Karyawan</label>
                                <select
                                    value={selectedEmployee}
                                    onChange={(e) => { setSelectedEmployee(e.target.value); applyFilter(startDate, endDate, e.target.value, selectedProject); }}
                                    className="text-xs border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-lg py-2 pl-3 pr-8 font-semibold focus:ring-brand-500 cursor-pointer"
                                >
                                    <option value="">Semua Karyawan</option>
                                    {allEmployees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Project Filter */}
                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Project</label>
                                <select
                                    value={selectedProject}
                                    onChange={(e) => { setSelectedProject(e.target.value); applyFilter(startDate, endDate, selectedEmployee, e.target.value); }}
                                    className="text-xs border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-lg py-2 pl-3 pr-8 font-semibold focus:ring-brand-500 cursor-pointer"
                                >
                                    <option value="">Semua Project</option>
                                    {projects.map(proj => (
                                        <option key={proj.id} value={proj.id}>{proj.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Apply */}
                            <button
                                onClick={handleApply}
                                disabled={isLoading}
                                className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg shadow-sm transition flex items-center gap-2 text-xs font-bold disabled:opacity-50"
                            >
                                {isLoading ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
                                Terapkan
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Pending */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pending</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{totalTasksPending}</p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">Tugas belum selesai</p>
                            </div>
                            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-600 dark:text-amber-400">
                                <Clock size={28} />
                            </div>
                        </div>

                        {/* Completed */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Selesai</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{totalTasksCompleted}</p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">{formatDateID(startDate)} - {formatDateID(endDate)}</p>
                            </div>
                            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-green-600 dark:text-green-400">
                                <CheckCircle size={28} />
                            </div>
                        </div>

                        {/* Karyawan Aktif */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Karyawan Aktif</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{activeEmployees}</p>
                            </div>
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                                <Users size={28} />
                            </div>
                        </div>

                        {/* Total Project */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Project</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{totalProjectsActive}</p>
                            </div>
                            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                                <Briefcase size={28} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Employee Table */}
                        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                <h3 className="font-bold text-gray-800 dark:text-white">Performa Karyawan</h3>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    Periode: {formatDateID(startDate)} - {formatDateID(endDate)}
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 font-bold uppercase text-xs">
                                        <tr>
                                            <th className="px-6 py-4">Karyawan</th>
                                            <th className="px-6 py-4 text-center">Pending</th>
                                            <th className="px-6 py-4 text-center">Selesai</th>
                                            <th className="px-6 py-4 text-center">Project</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {employees.length > 0 ? employees.map((employee) => (
                                            <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                                                <td className="px-6 py-4 flex items-center gap-3">
                                                    <img
                                                        src={employee.avatar ? `/storage/${employee.avatar}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=random`}
                                                        alt={employee.name}
                                                        className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700"
                                                    />
                                                    <div>
                                                        <p className="font-bold text-gray-800 dark:text-white">{employee.name}</p>
                                                        <p className="text-xs text-gray-400 dark:text-gray-500">Karyawan</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                                                        {employee.tasks_pending}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                                                        {employee.tasks_completed}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                                                        {employee.projects_involved}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400 italic">
                                                    Tidak ada data karyawan untuk periode ini.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Recent Activity Feed */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col h-[500px]">
                            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/20">
                                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                    <Activity size={18} className="text-brand-500" /> Aktivitas Terbaru
                                </h3>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{activities.length} Kegiatan</span>
                            </div>
                            <div className="p-6 overflow-y-auto flex-1 space-y-6 custom-scrollbar">
                                {activities.length > 0 ? activities.map((log) => (
                                    <div key={log.id} className="flex gap-4 relative">
                                        <div className="absolute top-8 left-[19px] bottom-[-24px] w-0.5 bg-gray-100 dark:bg-gray-700"></div>

                                        <div className="flex-shrink-0 z-10">
                                            <img
                                                src={log.user?.avatar ? `/storage/${log.user.avatar}` : `https://ui-avatars.com/api/?name=${log.user?.name || 'User'}&background=random`}
                                                alt={log.user?.name}
                                                className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 shadow-sm"
                                            />
                                        </div>
                                        <div className="flex-1 pb-1">
                                            <p className="text-xs mb-0.5 flex justify-between">
                                                <span className="font-semibold text-gray-700 dark:text-gray-300">{log.user?.name || 'Unknown'}</span>
                                                <span className="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded">{log.created_at}</span>
                                            </p>
                                            <p className="text-sm text-gray-800 dark:text-gray-200 font-medium leading-snug">
                                                {log.description || log.action}
                                            </p>
                                            <div className="mt-1.5 flex items-center gap-2 text-[10px] text-gray-400 dark:text-gray-500">
                                                <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded border border-blue-100 dark:border-blue-800/50 truncate max-w-[120px]">
                                                    {log.project_name}
                                                </span>
                                                <span>•</span>
                                                <span className="truncate max-w-[150px] text-gray-500 dark:text-gray-400">{log.card_title}</span>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-10 text-gray-400 dark:text-gray-600">
                                        Tidak ada aktivitas tercatat pada periode ini.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
