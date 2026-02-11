import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Briefcase, Clock, CheckCircle, TrendingUp, Activity } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

export default function EmployeeDashboard({ tasks, history, stats }) {
    const { auth } = usePage().props;

    return (
        <AppLayout header="Workspace Saya">
            <Head title="Tugas Karyawan" />

            <div className="max-w-7xl mx-auto space-y-8">

                {/* --- WELCOME HEADER --- */}
                <div className="bg-gradient-to-r from-brand-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-brand-900/10 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-extrabold mb-2">Halo, {auth.user.name}! </h2>
                        <p className="text-brand-100 font-medium">Siap untuk menyelesaikan tugas hari ini?</p>

                        <div className="flex gap-6 mt-8">
                            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4 border border-white/10">
                                <div className="p-3 bg-white/20 rounded-xl">
                                    <Clock className="text-white" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-brand-100 uppercase tracking-wider font-bold">Pending</p>
                                    <p className="text-2xl font-bold">{stats.pending} Tugas</p>
                                </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4 border border-white/10">
                                <div className="p-3 bg-emerald-500/20 rounded-xl">
                                    <CheckCircle className="text-emerald-300" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-emerald-100 uppercase tracking-wider font-bold">Selesai</p>
                                    <p className="text-2xl font-bold">{stats.completed}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decor */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="absolute bottom-0 right-20 w-40 h-40 bg-indigo-500/30 rounded-full blur-2xl pointer-events-none"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* --- LEFT: PROJECTS --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <Briefcase className="text-brand-500" size={20} /> Project Aktif
                            </h3>
                        </div>

                        {tasks.length === 0 ? (
                            <div className="p-12 text-center bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 border-dashed border-gray-200 dark:border-gray-700">
                                <div className="w-16 h-16 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                    <CheckCircle size={32} />
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">Hore! Tidak ada tugas pending.</p>
                                <p className="text-sm text-gray-400 mt-1">Istirahat sejenak sambil menunggu tugas baru.</p>
                            </div>
                        ) : (
                            <div className="grid gap-5 md:grid-cols-2">
                                {tasks.map((task) => (
                                    <div key={task.id} className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:shadow-brand-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-brand-50 dark:bg-brand-900/20 text-brand-600 rounded-2xl group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                                                <Briefcase size={20} />
                                            </div>
                                            {task.status === 'completed' ? (
                                                <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] px-2.5 py-1 rounded-full uppercase font-bold tracking-wider">
                                                    Finished
                                                </span>
                                            ) : (
                                                <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] px-2.5 py-1 rounded-full uppercase font-bold tracking-wider">
                                                    Active
                                                </span>
                                            )}
                                        </div>

                                        <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2 group-hover:text-brand-600 transition-colors">
                                            {task.name}
                                        </h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 flex-1">
                                            {task.description || 'Tidak ada deskripsi project.'}
                                        </p>

                                        <div className="pt-4 border-t border-gray-50 dark:border-gray-700 flex justify-end">
                                            <Link
                                                href={route('tasks.show', task.uuid)}
                                                className="w-full bg-gray-50 hover:bg-brand-600 hover:text-white text-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-brand-600 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-md"
                                            >
                                                Masuk Kerja <ArrowRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* --- RIGHT: RECENT ACTIVITY --- */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-6">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                                <Activity className="text-orange-500" size={20} /> Aktivitas Terakhir
                            </h3>

                            {history.length === 0 ? (
                                <p className="text-sm text-gray-500 py-4 text-center">Belum ada aktivitas tercatat.</p>
                            ) : (
                                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-3.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                                    {history.map((log, index) => (
                                        <div key={log.id} className="relative flex items-start gap-4">
                                            <div className="absolute left-0 top-1 h-7 w-7 rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 flex items-center justify-center z-10">
                                                <div className="h-2 w-2 rounded-full bg-brand-500"></div>
                                            </div>
                                            <div className="pl-6">
                                                <p className="text-xs font-semibold text-gray-500 mb-0.5">
                                                    {formatDistanceToNow(new Date(log.created_at), { addSuffix: true, locale: id })}
                                                </p>
                                                <p className="text-sm font-medium text-gray-800 dark:text-white leading-snug">
                                                    You <span className="text-brand-600">
                                                        {log.action === 'moved' ? 'moved card' :
                                                            log.action === 'completed_step' ? 'completed task' :
                                                                'uploaded file'}
                                                    </span> in <span className="font-bold">{log.card?.title}</span> (Project: {log.card?.task?.name})
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}