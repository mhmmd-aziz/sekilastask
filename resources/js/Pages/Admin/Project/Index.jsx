import React from 'react';
import Swal from 'sweetalert2';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, useForm } from '@inertiajs/react'; // Import useForm for delete
import { FolderPlus, Pencil, Trash2, Calendar, CheckCircle, Archive, LayoutGrid } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function ProjectIndex({ projects }) {
    const { delete: destroy } = useForm(); // Hook for delete action

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Project?',
            text: "Semua tugas di dalamnya akan hilang permanen!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, Hapus!'
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(route('projects.destroy', id));
            }
        });
    };

    return (
        <AppLayout header="Manajemen Project">
            <Head title="Projects" />

            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Daftar Project</h2>
                        <p className="text-sm text-gray-500">Kelola semua project dan tenggat waktunya.</p>
                    </div>
                    <Link
                        href={route('projects.create')}
                        className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-brand-500/30 transition shadow-brand-500/30"
                    >
                        <FolderPlus size={18} />
                        Buat Project
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                <tr>
                                    <th className="px-6 py-4 font-semibold text-gray-600 dark:text-gray-300">Nama Project</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 dark:text-gray-300">Progress</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 dark:text-gray-300">Deadline</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 dark:text-gray-300">Status</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 dark:text-gray-300 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {projects.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                                            Belum ada data project.
                                        </td>
                                    </tr>
                                ) : (
                                    projects.map((project) => {
                                        // Use Granular Progress from Model
                                        const progress = project.progress;

                                        return (
                                            <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-2 bg-brand-50 dark:bg-brand-900/20 text-brand-600 rounded-lg">
                                                            <LayoutGrid size={18} />
                                                        </div>
                                                        <div>
                                                            <Link href={route('tasks.show', project.uuid)} className="font-bold text-gray-800 dark:text-white line-clamp-1 hover:text-brand-600 hover:underline">{project.name}</Link>
                                                            <p className="text-xs text-gray-500 line-clamp-1 max-w-[200px]">{project.description || '-'}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-24 bg-gray-100 dark:bg-gray-600 rounded-full h-1.5">
                                                            <div className={`h-1.5 rounded-full ${progress >= 100 ? 'bg-green-500' : 'bg-brand-500'}`} style={{ width: `${progress}%` }}></div>
                                                        </div>
                                                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{progress}%</span>
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 mt-1">{project.completed_cards_count} / {project.cards_count} Tasks Completed</p>
                                                </td>

                                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                    {project.deadline ? (
                                                        <div className="flex items-center gap-1.5">
                                                            <Calendar size={14} className="text-gray-400" />
                                                            <span>{format(new Date(project.deadline), 'dd MMM yyyy', { locale: id })}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs italic">Setiap saat</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <StatusBadge status={project.status} />
                                                </td>
                                                <td className="px-6 py-4 text-right space-x-2">
                                                    <Link
                                                        href={route('projects.edit', project.id)}
                                                        className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(project.id)}
                                                        className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

const StatusBadge = ({ status }) => {
    switch (status) {
        case 'completed':
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
                    <CheckCircle size={12} /> Selesai
                </span>
            );
        case 'archived':
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500 border border-gray-200">
                    <Archive size={12} /> Arsip
                </span>
            );
        default:
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                    <LayoutGrid size={12} /> Aktif
                </span>
            );
    }
};
