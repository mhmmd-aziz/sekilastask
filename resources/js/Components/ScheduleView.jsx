import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import { FileText, Link as LinkIcon, Download, Trash2, UploadCloud, Plus, X, Globe, Eye } from 'lucide-react';
import Swal from 'sweetalert2';

export default function ScheduleView({ task, readOnly = false }) {
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploadType, setUploadType] = useState('file'); // 'file' or 'link'

    // Form handling
    const { data, setData, post, processing, reset, errors } = useForm({
        task_id: task.id,
        type: 'file',
        file: null,
        url: '',
        original_name: '', // For link name
        description: ''
    });

    const handleTypeChange = (type) => {
        setUploadType(type);
        setData('type', type);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('project-files.store'), {
            onSuccess: () => {
                setShowUploadModal(false);
                reset();
                Swal.fire({ icon: 'success', title: 'Berhasil', text: 'File/Link berhasil ditambahkan!', timer: 1500, showConfirmButton: false });
            },
            onError: (err) => {
                console.error(err);
                const msg = err.url || err.file || 'Periksa kembali input Anda.';
                Swal.fire({ icon: 'error', title: 'Gagal', text: msg });
            }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus File?',
            text: 'File yang dihapus tidak dapat dikembalikan.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('project-files.destroy', id), {
                    onSuccess: () => Swal.fire({ icon: 'success', title: 'Terhapus', text: 'File berhasil dihapus.', timer: 1500, showConfirmButton: false })
                });
            }
        });
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '-';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    // Helper to get file icon
    const getFileIcon = (mimeType) => {
        if (!mimeType) return <FileText size={24} className="text-gray-400" />;
        if (mimeType.includes('image')) return <Eye size={24} className="text-purple-500" />;
        if (mimeType.includes('pdf')) return <FileText size={24} className="text-red-500" />;
        if (mimeType.includes('spreadsheet') || mimeType.includes('excel')) return <FileText size={24} className="text-green-500" />;
        if (mimeType.includes('word') || mimeType.includes('document')) return <FileText size={24} className="text-blue-500" />;
        return <FileText size={24} className="text-gray-500" />;
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden animate-fade-in-up">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                        <UploadCloud className="text-brand-500" size={20} /> Schedule & Files
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Kumpulan file project, brief, referensi, dan link penting.
                    </p>
                </div>
                {!readOnly && (
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all transform hover:scale-105"
                    >
                        <Plus size={18} /> Tambah File / Link
                    </button>
                )}
            </div>

            {/* File List */}
            <div className="p-6">
                {task.project_files && task.project_files.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {task.project_files.map((file) => (
                            <div key={file.id} className="group relative bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-800 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center flex-shrink-0 shadow-sm">
                                        {file.type === 'link' ? <LinkIcon size={24} className="text-blue-500" /> : getFileIcon(file.mime_type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm truncate" title={file.original_name}>
                                            {file.original_name}
                                        </h4>
                                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2 min-h-[1.5em]">
                                            {file.description || 'Tidak ada keterangan'}
                                        </p>

                                        <div className="flex items-center gap-2 mt-3 text-[10px] text-gray-400">
                                            <span className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-gray-600 dark:text-gray-300 font-bold">
                                                {file.type === 'link' ? 'LINK' : formatFileSize(file.size)}
                                            </span>
                                            <span>•</span>
                                            <span className="truncate">Oleh {file.uploader?.name || 'Admin'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {file.type === 'link' ? (
                                        <a
                                            href={file.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-1.5 rounded-lg bg-white dark:bg-gray-800 text-blue-500 hover:text-blue-600 shadow-sm border border-gray-100 dark:border-gray-700"
                                            title="Buka Link"
                                        >
                                            <Globe size={14} />
                                        </a>
                                    ) : (
                                        <a
                                            href={`/storage/${file.file_path}`}
                                            target="_blank"
                                            download
                                            className="p-1.5 rounded-lg bg-white dark:bg-gray-800 text-green-500 hover:text-green-600 shadow-sm border border-gray-100 dark:border-gray-700"
                                            title="Download File"
                                        >
                                            <Download size={14} />
                                        </a>
                                    )}

                                    {!readOnly && (
                                        <button
                                            onClick={() => handleDelete(file.id)}
                                            className="p-1.5 rounded-lg bg-white dark:bg-gray-800 text-red-500 hover:text-red-600 shadow-sm border border-gray-100 dark:border-gray-700"
                                            title="Hapus"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200 dark:border-gray-700 dark:bg-gray-800/50">
                        <UploadCloud size={48} className="mx-auto text-gray-300 mb-3" />
                        <h4 className="text-gray-500 font-bold">Belum ada file schedule</h4>
                        <p className="text-sm text-gray-400 mt-1">Upload file brief, timeline, atau referensi di sini.</p>
                        <button
                            onClick={() => setShowUploadModal(true)}
                            className="mt-4 text-brand-600 font-bold text-sm hover:underline"
                        >
                            Upload File Pertama
                        </button>
                    </div>
                )}
            </div>

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-scale-up">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                            <h3 className="font-bold text-gray-800 dark:text-white">Tambah File / Link</h3>
                            <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {/* Type Selector */}
                            <div className="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-xl">
                                <button
                                    type="button"
                                    onClick={() => handleTypeChange('file')}
                                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${uploadType === 'file' ? 'bg-white dark:bg-gray-700 shadow text-brand-600' : 'text-gray-500'}`}
                                >
                                    Upload File
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleTypeChange('link')}
                                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${uploadType === 'link' ? 'bg-white dark:bg-gray-700 shadow text-brand-600' : 'text-gray-500'}`}
                                >
                                    Link External
                                </button>
                            </div>

                            {uploadType === 'file' ? (
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Pilih File</label>
                                    <input
                                        type="file"
                                        onChange={e => setData('file', e.target.files[0])}
                                        className="w-full text-xs text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 dark:file:bg-brand-900/30 dark:file:text-brand-400"
                                    />
                                    {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}
                                </div>
                            ) : (
                                <>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Judul Link</label>
                                        <input
                                            type="text"
                                            value={data.original_name}
                                            onChange={e => setData('original_name', e.target.value)}
                                            placeholder="Contoh: Brief GDrive"
                                            className="w-full px-3 py-2 rounded-xl text-sm border-gray-200 focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">URL Link</label>
                                        <input
                                            type="url"
                                            value={data.url}
                                            onChange={e => setData('url', e.target.value)}
                                            placeholder="https://..."
                                            className="w-full px-3 py-2 rounded-xl text-sm border-gray-200 focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 bg-white"
                                        />
                                        {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url}</p>}
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Keterangan (Opsional)</label>
                                <textarea
                                    rows="3"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="Tulis catatan tentang file ini..."
                                    className="w-full px-3 py-2 rounded-xl text-sm border-gray-200 focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 bg-white resize-none"
                                ></textarea>
                            </div>

                            <div className="pt-2 flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowUploadModal(false)}
                                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-xl text-xs font-bold shadow-lg shadow-brand-500/20 transition disabled:opacity-70"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
