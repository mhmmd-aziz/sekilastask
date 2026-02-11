import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ChevronLeft, Pencil } from 'lucide-react';

export default function ProjectEdit({ project }) {
    const { data, setData, put, processing, errors } = useForm({
        name: project.name || '',
        description: project.description || '',
        deadline: project.deadline || '',
        status: project.status || 'active'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('projects.update', project.id));
    };

    return (
        <AppLayout header="Edit Project">
            <Head title={`Edit ${project.name}`} />

            <div className="max-w-3xl mx-auto">
                <Link
                    href={route('projects.index')}
                    className="inline-flex items-center text-sm text-gray-500 hover:text-brand-600 mb-6 transition"
                >
                    <ChevronLeft size={16} /> Kembali ke Daftar
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                    <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
                        <div className="p-3 bg-brand-50 dark:bg-brand-900/20 text-brand-600 rounded-xl">
                            <Pencil size={32} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Edit Project</h2>
                            <p className="text-gray-500 text-sm">Perbarui informasi project ini.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Nama Project */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama Project</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                                placeholder="Contoh: Website Redesign 2024"
                            />
                            {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                        </div>

                        {/* Deskripsi */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Deskripsi</label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition h-32 resize-none"
                                placeholder="Jelaskan tujuan dan ruang lingkup project..."
                            ></textarea>
                            {errors.description && <div className="text-red-500 text-sm mt-1">{errors.description}</div>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Deadline */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Deadline (Opsional)</label>
                                <input
                                    type="date"
                                    value={data.deadline ? data.deadline.substring(0, 10) : ''}
                                    onChange={(e) => setData('deadline', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                                />
                                {errors.deadline && <div className="text-red-500 text-sm mt-1">{errors.deadline}</div>}
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Status</label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition appearance-none"
                                >
                                    <option value="active">Active (Sedang Berjalan)</option>
                                    <option value="completed">Completed (Selesai)</option>
                                    <option value="archived">Archived (Diarsipkan)</option>
                                </select>
                                {errors.status && <div className="text-red-500 text-sm mt-1">{errors.status}</div>}
                            </div>
                        </div>

                        <div className="pt-6 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-gray-700">
                            <Link
                                href={route('projects.index')}
                                className="px-6 py-2.5 rounded-xl font-semibold text-gray-500 hover:bg-gray-100 transition"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-2.5 rounded-xl font-bold shadow-lg shadow-brand-500/30 transition disabled:opacity-70"
                            >
                                {processing ? 'Simpan Perubahan' : 'Update Project'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
