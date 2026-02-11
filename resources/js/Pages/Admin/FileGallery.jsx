import React, { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Download, User, Calendar, Clock, CheckCircle, AlertCircle, HardDrive, ExternalLink, Filter, Trash2, Shield, CloudUpload } from 'lucide-react';
import Swal from 'sweetalert2';

export default function FileGallery({ files, projects, filters }) {

    const [selectedProject, setSelectedProject] = useState(filters.project_id || '');
    const [selectedFiles, setSelectedFiles] = useState([]);

    const handleFilterChange = (e) => {
        setSelectedProject(e.target.value);
        router.get(route('admin.files.index'), { project_id: e.target.value }, { preserveState: true });
    };

    const toggleSelectFile = (id) => {
        if (selectedFiles.includes(id)) {
            setSelectedFiles(selectedFiles.filter(fid => fid !== id));
        } else {
            setSelectedFiles([...selectedFiles, id]);
        }
    };

    const handleBulkAction = (action) => {
        if (selectedFiles.length === 0) return;

        let title = 'Konfirmasi Aksi';
        let text = `Anda akan memproses ${selectedFiles.length} file.`;
        let confirmText = 'Ya, Lanjutkan';
        let confirmColor = '#2563EB';

        if (action === 'delete') {
            title = 'Hapus File Permanen?';
            text = 'File yang dihapus tidak dapat dikembalikan!';
            confirmText = 'Hapus Sekarang';
            confirmColor = '#d33';
        } else if (action === 'keep') {
            title = 'Simpan File Selamanya?';
            text = 'File tidak akan dihapus otomatis oleh sistem.';
            confirmText = 'Ya, Simpan';
            confirmColor = '#10B981';
        }

        Swal.fire({
            title: title,
            text: text,
            icon: action === 'delete' ? 'warning' : 'question',
            showCancelButton: true,
            confirmButtonColor: confirmColor,
            cancelButtonColor: '#6B7280',
            confirmButtonText: confirmText
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('admin.files.bulk-action'), {
                    ids: selectedFiles,
                    action: action
                }, {
                    onSuccess: () => {
                        setSelectedFiles([]);
                        // Swal.fire('Berhasil!', 'Aksi telah dijalankan.', 'success');
                    }
                });
            }
        });
    };

    return (
        <AppLayout header="File Gallery">
            <Head title="File Gallery" />

            <div className="max-w-7xl mx-auto space-y-6 relative pb-24">

                {/* Header Controls */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                            <span className="p-2 bg-brand-50 text-brand-600 rounded-lg"><HardDrive size={24} /></span>
                            Semua File Upload
                        </h2>
                        <p className="text-sm text-gray-500 mt-1 ml-11">Kelola penyimpanan dan backup file project.</p>
                    </div>

                    <div className="mt-4 md:mt-0 flex items-center gap-3">
                        <div className="relative">
                            <select
                                className="pl-10 pr-8 py-2.5 bg-gray-50 dark:bg-gray-700 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-brand-500 transition-all dark:text-white cursor-pointer hover:bg-gray-100"
                                value={selectedProject}
                                onChange={handleFilterChange}
                            >
                                <option value="">Semua Project</option>
                                {projects.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                            <Filter size={16} className="absolute left-3 top-3 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Bulk Action Floating Bar */}
                <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${selectedFiles.length > 0 ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
                    <div className="bg-gray-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-6 border border-gray-700 backdrop-blur-md bg-opacity-95">
                        <span className="font-bold text-sm bg-gray-700 px-3 py-1 rounded-full">{selectedFiles.length} Selected</span>
                        <div className="h-6 w-px bg-gray-700"></div>
                        <div className="flex gap-2">

                            <button onClick={() => handleBulkAction('backup')} className="flex flex-col items-center gap-1 group">
                                <span className="p-2 rounded-full bg-blue-600 group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/30">
                                    <CloudUpload size={18} />
                                </span>
                                <span className="text-[10px] font-bold text-gray-300 group-hover:text-white">Backup</span>
                            </button>

                            <button onClick={() => handleBulkAction('keep')} className="flex flex-col items-center gap-1 group">
                                <span className="p-2 rounded-full bg-emerald-600 group-hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-500/30">
                                    <Shield size={18} />
                                </span>
                                <span className="text-[10px] font-bold text-gray-300 group-hover:text-white">Keep</span>
                            </button>

                            <button onClick={() => handleBulkAction('delete')} className="flex flex-col items-center gap-1 group">
                                <span className="p-2 rounded-full bg-red-600 group-hover:bg-red-500 transition-colors shadow-lg shadow-red-500/30">
                                    <Trash2 size={18} />
                                </span>
                                <span className="text-[10px] font-bold text-gray-300 group-hover:text-white">Delete</span>
                            </button>
                        </div>
                        <div className="h-6 w-px bg-gray-700"></div>
                        <button onClick={() => setSelectedFiles([])} className="text-gray-400 hover:text-white text-xs font-bold">Batal</button>
                    </div>
                </div>

                {/* File Grid */}
                {!files.data || files.data.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <FileText size={40} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">Tidak ada file ditemukan</h3>
                        <p className="text-gray-500">Coba ubah filter project atau upload file baru.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {files.data.map((file) => (
                            <div
                                key={file.id}
                                className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col ${selectedFiles.includes(file.id) ? 'border-brand-500 ring-2 ring-brand-500/30' : 'border-gray-100 dark:border-gray-700'}`}
                                onClick={() => toggleSelectFile(file.id)}
                            >
                                {/* Checkbox Overlay */}
                                <div className={`absolute top-3 right-3 z-10 transition-all duration-200 ${selectedFiles.includes(file.id) ? 'opacity-100 scale-100' : 'opacity-0 scale-75 group-hover:opacity-100'}`}>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-sm ${selectedFiles.includes(file.id) ? 'bg-brand-500 border-brand-500 text-white' : 'bg-white border-gray-300 text-transparent hover:border-brand-400'}`}>
                                        <CheckCircle size={14} fill="currentColor" />
                                    </div>
                                </div>

                                {/* Info Header */}
                                <div className="p-4 border-b border-gray-50 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-700/30 flex justify-between items-start pointer-events-none">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-600 flex items-center justify-center text-brand-500 shadow-sm border border-gray-100 dark:border-gray-500">
                                            <FileText size={20} />
                                        </div>
                                        <div className="overflow-hidden">
                                            <p className="text-sm font-bold text-gray-700 dark:text-white truncate max-w-[120px]" title={file.name}>
                                                {file.name}
                                            </p>
                                            <p className="text-[10px] text-gray-400 font-mono">{(file.size / 1024).toFixed(1)} KB</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Main Details */}
                                <div className="p-4 space-y-4 flex-1 pointer-events-none">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                                            <User size={14} className="text-gray-400" />
                                            <span className="font-medium text-gray-700 dark:text-gray-200">{file.uploader}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                            <span className="w-3.5 flex justify-center"><div className="w-1.5 h-1.5 rounded-full bg-brand-400"></div></span>
                                            <span className="truncate" title={file.task}>
                                                {file.task}
                                            </span>
                                        </div>
                                    </div>

                                    {file.expires_at !== 'Selamanya' ? (
                                        <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-3 border border-red-100 dark:border-red-900/20">
                                            <p className="text-[10px] text-red-500 font-bold flex items-center gap-1.5 mb-1 uppercase tracking-wider">
                                                <AlertCircle size={12} /> Auto-Delete
                                            </p>
                                            <p className="text-xs font-mono font-bold text-red-700 dark:text-red-300">
                                                {file.expires_at}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="bg-emerald-50 dark:bg-emerald-900/10 rounded-xl p-3 border border-emerald-100 dark:border-emerald-900/20">
                                            <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1.5 uppercase tracking-wider">
                                                <Shield size={12} /> Disimpan Selamanya
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Footer Actions - Stop Propagation to enable click */}
                                <div className="p-3 bg-gray-50 border-t border-gray-100 dark:bg-gray-700/30 dark:border-gray-700 flex gap-2" onClick={e => e.stopPropagation()}>
                                    <a
                                        href={file.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 py-2.5 rounded-lg text-xs font-bold border border-gray-200 dark:border-gray-500 hover:bg-gray-50 hover:text-brand-600 hover:border-brand-200 flex items-center justify-center gap-2 transition-all shadow-sm"
                                    >
                                        <Download size={14} /> Preview
                                    </a>
                                    {file.drive_link && (
                                        <a
                                            href={file.drive_link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 py-2.5 rounded-lg text-xs font-bold border border-blue-100 dark:border-blue-800 hover:bg-blue-100 flex items-center justify-center gap-2 transition-all"
                                        >
                                            <ExternalLink size={14} /> Drive
                                        </a>
                                    )}
                                </div>

                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                <div className="flex justify-center mt-10 pb-8">
                    {files.links && files.links.length > 3 && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {files.links.map((link, k) => (
                                <Link
                                    key={k}
                                    href={link.url}
                                    className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${link.active
                                        ? 'bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-500/30'
                                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                                        } ${!link.url && 'opacity-50 cursor-not-allowed hidden'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </AppLayout>
    );
}
