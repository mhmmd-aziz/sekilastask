import React, { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle, Calendar, Search, Folder, Clock, ArrowUpRight } from 'lucide-react';

export default function CompletedActivities({ completedTasks }) {
    const [searchTerm, setSearchTerm] = useState('');

    // Filter tasks based on search term
    const filteredTasks = completedTasks.filter(task => {
        const taskName = task.title || '';
        const projectName = task.step?.task?.name || '';

        return taskName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            projectName.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <AppLayout header="Aktivitas Selesai">
            <Head title="Aktivitas Selesai" />

            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
                            Riwayat Pekerjaan
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Daftar tugas yang telah Anda selesaikan di semua project.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex items-center gap-3">
                            <div className="bg-green-100 dark:bg-green-900/30 p-1.5 rounded-md text-green-600 dark:text-green-400">
                                <CheckCircle size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium uppercase">Total Selesai</p>
                                <p className="text-lg font-bold text-gray-800 dark:text-white leading-none">
                                    {completedTasks.length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search & Content */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">

                    {/* Toolbar */}
                    <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                        <div className="relative w-full sm:w-72">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Search size={16} />
                            </div>
                            <input
                                type="text"
                                placeholder="Cari nama tugas atau project..."
                                className="pl-10 pr-4 py-2 w-full text-sm rounded-xl border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Table View */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider font-semibold border-b border-gray-100 dark:border-gray-700">
                                    <th className="px-6 py-4">Tugas</th>
                                    <th className="px-6 py-4">Project</th>
                                    <th className="px-6 py-4">Waktu Selesai</th>
                                    <th className="px-6 py-4 text-right"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredTasks.length > 0 ? (
                                    filteredTasks.map((card) => (
                                        <tr key={card.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="font-semibold text-gray-800 dark:text-white text-sm group-hover:text-brand-600 transition-colors">
                                                        {card.title}
                                                    </p>
                                                    {card.description && (
                                                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1 max-w-xs font-normal">
                                                            {card.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-xs font-medium border border-blue-100 dark:border-blue-800/30">
                                                    <Folder size={12} />
                                                    {card.step?.task?.name || '-'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                                                        <Calendar size={14} className="text-gray-400" />
                                                        {new Date(card.completed_at_log || card.updated_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                    </span>
                                                    <span className="text-xs text-gray-400 mt-0.5 flex items-center gap-1.5 ml-0.5">
                                                        <Clock size={12} />
                                                        {new Date(card.completed_at_log || card.updated_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Link
                                                    href={route('tasks.show', card.step?.task_id)}
                                                    className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all opacity-0 group-hover:opacity-100"
                                                    title="Lihat Project"
                                                >
                                                    <ArrowUpRight size={18} />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                                                    <Search size={24} className="text-gray-300" />
                                                </div>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">
                                                    {searchTerm ? `Tidak ditemukan tugas dengan nama "${searchTerm}"` : 'Belum ada aktivitas selesai.'}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AppLayout>
    );
}
