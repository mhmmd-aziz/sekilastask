import React, { useState } from 'react';
import { useForm, usePage, router } from '@inertiajs/react';
import { X, FileText, UploadCloud, Link as IconLink, CheckCircle, AlertTriangle, AlertCircle, Save, User, Image as ImageIcon, PlayCircle, Eye, Edit2, Trash2, CheckSquare, Clock, Calendar, FileSpreadsheet, FileCode, FileArchive, FileType } from 'lucide-react';
import MultiSelectUser from '@/Components/MultiSelectUser';
import Swal from 'sweetalert2';
import ReactLoading from 'react-loading';

export default function CardModal({ card, task, onClose, employees = [] }) {
    const { auth } = usePage().props;
    if (!card) return null;

    const isAdmin = auth.user.role === 'admin';
    const isAssignee = auth.user.id === card.assignee_id || (card.assignees && card.assignees.some(u => u.id === auth.user.id));

    const canEditBrief = isAdmin;
    const canReview = isAdmin;
    const canUploadWork = isAssignee && task.status !== 'completed';
    const myPivot = card.assignees?.find(u => u && u.id === auth.user.id);
    const myPivotStatus = myPivot?.pivot?.status || 'in_progress';
    const alreadySubmitted = myPivotStatus === 'submitted' || myPivotStatus === 'approved';
    const allAssigneesDone = card.assignees?.length > 0 && card.assignees.every(u => u && (u.pivot?.status === 'submitted' || u.pivot?.status === 'approved'));

    const [activeTab, setActiveTab] = useState(isAdmin ? 'brief' : 'work');

    // FORM UPDATE (Admin)
    const { data, setData, put, processing: processingBrief } = useForm({
        title: card.title || '',
        assignee_ids: card.assignees && Array.isArray(card.assignees)
            ? card.assignees.filter(u => u && u.id).map(u => u.id)
            : (card.assignee_id ? [card.assignee_id] : []),
        description: card.description || '',
        start_date: card.start_date || '',
        due_date: card.due_date || '',
        ref_link: card.ref_link || '',
    });

    // EDIT TITLE & ASSIGNEE STATE
    const [isEditingTitle, setIsEditingTitle] = useState(false);

    // FORM LINK (Karyawan)
    const resultForm = useForm({ result_link: card.result_link || '', notes: '' });

    // FORM UPLOAD (Karyawan)
    const uploadForm = useForm({ card_id: card.id, file: null });

    // STAGED FILES (Preview sebelum upload)
    const [stagedFiles, setStagedFiles] = useState([]);
    const [uploadingStaged, setUploadingStaged] = useState(false);

    const handleStageFiles = (e) => {
        const files = Array.from(e.target.files);
        const maxSize = 50 * 1024 * 1024;
        const newStaged = files.filter(f => {
            if (f.size > maxSize) {
                Swal.fire({ icon: 'error', title: 'File Terlalu Besar', text: `${f.name} melebihi 50MB.` });
                return false;
            }
            return true;
        }).map(f => ({
            file: f,
            id: Math.random().toString(36).slice(2),
            name: f.name,
            size: f.size,
            type: f.type,
            previewUrl: f.type.startsWith('image/') ? URL.createObjectURL(f) : null
        }));
        setStagedFiles(prev => [...prev, ...newStaged]);
        e.target.value = ''; // Reset input
    };

    const removeStagedFile = (id) => {
        setStagedFiles(prev => {
            const removed = prev.find(f => f.id === id);
            if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
            return prev.filter(f => f.id !== id);
        });
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    // FORM ACTION (Admin)
    const approveForm = useForm({ next_step_id: '', next_assignee_id: '' });
    const rejectForm = useForm({ revision_notes: '' });

    // HANDLERS
    // HANDLERS
    const handleSaveBrief = (e) => {
        e.preventDefault();
        put(route('cards.update', card.uuid), {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({ icon: 'success', title: 'Berhasil', text: 'Simpan berhasil!', timer: 1500, showConfirmButton: false });
                setIsEditingTitle(false);
            }
        });
    };

    const handleSaveResultLink = (e) => {
        e.preventDefault();
        // Gunakan Router Manual agar lebih stabil
        router.put(route('cards.update', card.uuid), {
            result_link: resultForm.data.result_link
        }, {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({ icon: 'success', title: 'Terkirim', text: 'Link hasil dikirim!', timer: 1500, showConfirmButton: false });
                router.reload({ only: ['task'] }); // Refresh data agar admin bisa lihat
            },
            onError: (err) => Swal.fire({ icon: 'error', title: 'Gagal', text: JSON.stringify(err) })
        });
    };

    const handleUploadFile = async (e) => {
        if (e) e.preventDefault();
        if (stagedFiles.length === 0) return Swal.fire({ icon: 'warning', title: 'Perhatian', text: 'Pilih file dulu!' });

        setUploadingStaged(true);
        let successCount = 0;
        let failCount = 0;

        for (const staged of stagedFiles) {
            try {
                await new Promise((resolve, reject) => {
                    const formData = new FormData();
                    formData.append('card_id', card.id);
                    formData.append('file', staged.file);
                    router.post(route('uploads.store'), formData, {
                        preserveScroll: true,
                        forceFormData: true,
                        onSuccess: () => { successCount++; resolve(); },
                        onError: () => { failCount++; resolve(); }
                    });
                });
            } catch { failCount++; }
        }

        // Cleanup previews
        stagedFiles.forEach(f => { if (f.previewUrl) URL.revokeObjectURL(f.previewUrl); });
        setStagedFiles([]);
        setUploadingStaged(false);

        if (successCount > 0) {
            Swal.fire({ icon: 'success', title: 'Berhasil', text: `${successCount} file terupload!`, timer: 1500, showConfirmButton: false });
            router.reload({ only: ['task'] });
        }
        if (failCount > 0) {
            Swal.fire({ icon: 'error', title: 'Gagal', text: `${failCount} file gagal diupload.` });
        }
    };

    const handleApprove = (e) => { e.preventDefault(); approveForm.post(route('cards.approve', card.uuid), { onSuccess: onClose }); };
    const handleReject = (e) => { e.preventDefault(); rejectForm.post(route('cards.reject', card.uuid), { onSuccess: () => rejectForm.reset() }); };

    const [submitting, setSubmitting] = useState(false);
    const handleSubmitWork = () => {
        Swal.fire({
            title: 'Selesai Mengerjakan?',
            text: 'Status Anda akan berubah menjadi "Done" dan terlihat oleh Admin.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#2563EB',
            confirmButtonText: 'Ya, Selesai!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                setSubmitting(true);
                router.post(route('cards.submit', card.uuid), {}, {
                    preserveScroll: true,
                    onSuccess: () => {
                        setSubmitting(false);
                        Swal.fire({ icon: 'success', title: 'Berhasil!', text: 'Pekerjaan Anda telah diserahkan.', timer: 1500, showConfirmButton: false });
                    },
                    onError: () => {
                        setSubmitting(false);
                        Swal.fire({ icon: 'error', title: 'Gagal', text: 'Terjadi kesalahan.' });
                    }
                });
            }
        });
    };

    const handleUnsubmitWork = () => {
        Swal.fire({
            title: 'Batalkan Selesai?',
            text: 'Status Anda akan kembali ke "Working". Admin akan melihat perubahan ini.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            confirmButtonText: 'Ya, Batalkan!',
            cancelButtonText: 'Tidak Jadi'
        }).then((result) => {
            if (result.isConfirmed) {
                setSubmitting(true);
                router.post(route('cards.unsubmit', card.uuid), {}, {
                    preserveScroll: true,
                    onSuccess: () => {
                        setSubmitting(false);
                        Swal.fire({ icon: 'info', title: 'Dibatalkan', text: 'Status Anda kembali ke Working.', timer: 1500, showConfirmButton: false });
                    },
                    onError: () => {
                        setSubmitting(false);
                        Swal.fire({ icon: 'error', title: 'Gagal', text: 'Terjadi kesalahan.' });
                    }
                });
            }
        });
    };

    const renderPreview = (file) => {
        if (!file) return <span className="text-xs text-red-500">Error: No File</span>;

        const mimeType = file.mime_type || '';
        const fileName = file.file_name || 'unknown.file';
        const isImg = mimeType.startsWith('image/');
        const isVid = mimeType.startsWith('video/');
        const ext = fileName.split('.').pop().toLowerCase();

        // Cek apakah file lokal atau Google Drive
        let imgSrc = file.webViewLink || '#';
        if (file.webViewLink?.startsWith('http') && file.drive_file_id !== 'local') {
            // Jika Google Drive, convert ke preview link
            imgSrc = `https://drive.google.com/uc?export=view&id=${file.drive_file_id}`;
        }

        if (isImg) {
            return (
                <div className="w-full h-32 bg-gray-100 overflow-hidden rounded-t-lg relative group">
                    <img
                        src={imgSrc}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        alt={fileName}
                        loading="lazy"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/400x300?text=Image+Error";
                        }}
                    />
                </div>
            );
        }

        if (isVid) {
            return (
                <div className="w-full h-32 bg-black flex items-center justify-center rounded-t-lg relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <PlayCircle size={40} className="text-white opacity-80 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                </div>
            );
        }

        // Dokumen Lain (PDF, Docx, dll) - Enhanced UI
        let icon = <FileText size={32} />;
        let bgColor = "bg-gray-100";
        let iconColor = "text-gray-500";
        let label = "DOKUMEN";

        if (['pdf'].includes(ext)) {
            icon = <FileText size={40} />;
            bgColor = "bg-red-50";
            iconColor = "text-red-500";
            label = "PDF";
        } else if (['doc', 'docx'].includes(ext)) {
            icon = <FileText size={40} />;
            bgColor = "bg-blue-50";
            iconColor = "text-blue-500";
            label = "WORD";
        } else if (['xls', 'xlsx', 'csv'].includes(ext)) {
            icon = <FileSpreadsheet size={40} />;
            bgColor = "bg-green-50";
            iconColor = "text-green-500";
            label = "EXCEL";
        } else if (['ppt', 'pptx'].includes(ext)) {
            icon = <FileType size={40} />;
            bgColor = "bg-orange-50";
            iconColor = "text-orange-500";
            label = "PPT";
        } else if (['zip', 'rar', '7z'].includes(ext)) {
            icon = <FileArchive size={40} />;
            bgColor = "bg-yellow-50";
            iconColor = "text-yellow-600";
            label = "ARCHIVE";
        } else if (['txt', 'md'].includes(ext)) {
            icon = <FileCode size={40} />;
            bgColor = "bg-gray-100";
            iconColor = "text-gray-700";
            label = "TEXT";
        }

        return (
            <div className={`w-full h-32 ${bgColor} flex flex-col items-center justify-center rounded-t-lg transition-colors duration-300 group-hover:bg-opacity-80`}>
                <div className={`${iconColor} mb-2 drop-shadow-sm transform group-hover:scale-110 transition-transform duration-300`}>
                    {icon}
                </div>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${bgColor.replace('50', '200')} ${iconColor} bg-opacity-50 tracking-wider`}>
                    {label}
                </span>
                <span className="text-[9px] mt-1 text-gray-400 px-2 text-center w-full truncate opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2">
                    {fileName}
                </span>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-gray-800 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700">

                {/* HEADER */}
                <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between bg-gray-50 dark:bg-gray-900">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border border-blue-200">{task?.project?.name || 'Project'}</span>
                            <span className="text-gray-400 text-xs font-bold">&bull;</span>
                            <span className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">{card.step?.name || 'Unknown Step'}</span>
                        </div>
                        <h2 className="text-xl font-extrabold text-gray-800 dark:text-white leading-tight">{card.title}</h2>
                    </div>
                    <button onClick={onClose} className="bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 p-2 rounded-xl transition-all shadow-sm border border-gray-100 hover:border-red-100 group"><X size={20} className="group-hover:rotate-90 transition-transform duration-300" /></button>
                </div>

                {/* TABS */}
                <div className="flex border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 gap-6">
                    <button onClick={() => setActiveTab('brief')} className={`py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === 'brief' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Brief & Detail</button>
                    {(isAdmin || isAssignee) && <button onClick={() => setActiveTab('work')} className={`py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === 'work' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Status & Checklist</button>}
                    <button onClick={() => setActiveTab('result')} className={`py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === 'result' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Hasil Kerja</button>
                </div>

                {/* CONTENT */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700 relative">
                    {/* BRIEF TAB */}
                    {activeTab === 'brief' && (
                        <div className="space-y-6 animate-fade-in-up">
                            {/* DESCRIPTION */}
                            <div>
                                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Deskripsi Tugas {isAdmin && <span className="text-brand-500">(Editable)</span>}</label>
                                {isAdmin ? (
                                    <textarea rows={4} className="w-full text-sm border-gray-200 rounded-2xl focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 px-4 py-3 leading-relaxed bg-white" placeholder="Tulis deskripsi tugas di sini... (opsional)" value={data.description} onChange={e => setData('description', e.target.value)} />
                                ) : (
                                    <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50 text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                        {card.description || <span className="text-gray-400 italic">Belum ada deskripsi.</span>}
                                    </div>
                                )}
                            </div>

                            {/* REFERENCE LINK */}
                            <div>
                                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Link Referensi {isAdmin && <span className="text-brand-500">(Editable)</span>}</label>
                                {isAdmin ? (
                                    <input type="text" className="w-full text-sm border-gray-200 rounded-xl focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 px-4 py-2.5 bg-white" placeholder="https://... (opsional)" value={data.ref_link} onChange={e => setData('ref_link', e.target.value)} />
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-2 rounded-lg"><IconLink size={16} /></div>
                                        {card.ref_link ? (
                                            <a href={card.ref_link.startsWith('http') ? card.ref_link : `https://${card.ref_link}`} target="_blank" className="text-sm font-bold text-blue-600 hover:underline truncate hover:text-blue-800 transition-colors">
                                                {card.ref_link}
                                            </a>
                                        ) : <span className="text-sm text-gray-400 italic">Tidak ada link referensi.</span>}
                                    </div>
                                )}
                            </div>

                            {/* DEADLINE & STATUS INFO */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Deadline</label>
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
                                        <Calendar size={16} className="text-gray-400" />
                                        {card.due_date ? new Date(card.due_date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Status</label>
                                    <div className="flex items-center gap-2">
                                        {(() => {
                                            const status = card.status || 'todo';
                                            const colors = {
                                                'todo': 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
                                                'in_progress': 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
                                                'review': 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
                                                'revision': 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
                                                'done': 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
                                            };
                                            return <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${colors[status] || colors['todo']}`}>{status.replace('_', ' ')}</span>;
                                        })()}
                                    </div>
                                </div>
                            </div>

                            {/* ADMIN SAVE BUTTON */}
                            {isAdmin && (
                                <div className="flex justify-end pt-2">
                                    <button onClick={handleSaveBrief} disabled={processingBrief} className="bg-brand-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all flex items-center gap-2">
                                        <Save size={16} /> Simpan Brief
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* WORK TAB (STATUS & CHECKLIST) */}
                    {activeTab === 'work' && (
                        <div className="space-y-6 animate-fade-in-up">
                            {/* UPDATE STATUS (Only Assignees) */}
                            {isAssignee && !isAdmin && (
                                <>
                                    <div className={`p-5 rounded-2xl border ${alreadySubmitted ? 'bg-green-50/50 border-green-200' : 'bg-blue-50/50 border-blue-100'}`}>
                                        <p className="text-xs font-bold mb-3 flex items-center gap-2">
                                            {alreadySubmitted ? <><CheckCircle size={16} className="text-green-600" /> <span className="text-green-800">Pekerjaan Anda Sudah Diserahkan</span></> : <><Clock size={16} className="text-blue-600" /> <span className="text-blue-800">Status Pekerjaan Anda: Sedang Dikerjakan</span></>}
                                        </p>
                                        {!alreadySubmitted ? (
                                            <button
                                                onClick={handleSubmitWork}
                                                disabled={submitting}
                                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-green-500/20 transition-all flex items-center gap-2"
                                            >
                                                {submitting ? <ReactLoading type="spin" color="#fff" height={16} width={16} /> : <><CheckCircle size={16} /> Selesai Kerja</>}
                                            </button>
                                        ) : (
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-sm text-green-700 font-bold">
                                                    <CheckCircle size={18} />
                                                    <span>Done — Menunggu review Admin</span>
                                                </div>
                                                <button
                                                    onClick={handleUnsubmitWork}
                                                    disabled={submitting}
                                                    className="bg-white border border-red-200 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-50 hover:border-red-300 transition-all shadow-sm flex items-center gap-2"
                                                >
                                                    {submitting ? <ReactLoading type="spin" color="#EF4444" height={14} width={14} /> : <><AlertCircle size={14} /> Batalkan</>}
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* FILE YANG SUDAH DIUPLOAD - Preview sebelum submit */}
                                    {card.uploads?.length > 0 && (
                                        <div className="mt-4 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                                            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <ImageIcon size={14} /> File Terupload ({card.uploads.length})
                                            </label>
                                            <div className="space-y-2">
                                                {card.uploads.map(file => (
                                                    <div key={file.id || Math.random()} className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 px-3 py-2 rounded-lg border border-gray-100 dark:border-gray-700 group hover:border-brand-200 transition">
                                                        <div className="flex items-center gap-3">
                                                            <FileText size={16} className="text-gray-400" />
                                                            <div>
                                                                <span className="text-xs font-bold text-gray-700 dark:text-gray-200 block truncate max-w-[200px]">{file.file_name || 'file'}</span>
                                                                <span className="text-[10px] text-gray-400">oleh {file.user?.name || 'User'}</span>
                                                            </div>
                                                        </div>
                                                        <a href={file.webViewLink} target="_blank" className="text-brand-600 hover:text-brand-700 text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                                                            <Eye size={14} /> Lihat
                                                        </a>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {/* ADMIN CONTROLS */}
                            {isAdmin && (
                                <div className="space-y-4">
                                    <form onSubmit={handleSaveBrief} className="space-y-4">
                                        <div>
                                            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Edit Judul</label>
                                            <div className="flex gap-2">
                                                <input disabled={!isEditingTitle} className={`flex-1 text-sm font-bold border-gray-200 rounded-xl focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 px-4 py-2.5 transition-all bg-white ${!isEditingTitle ? 'bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 opacity-80 cursor-not-allowed' : ''}`} value={data.title} onChange={e => setData('title', e.target.value)} />
                                                {!isEditingTitle ? (
                                                    <button type="button" onClick={() => setIsEditingTitle(true)} className="bg-white border border-gray-200 text-gray-500 hover:text-brand-600 hover:border-brand-200 p-2.5 rounded-xl transition-all shadow-sm"><Edit2 size={18} /></button>
                                                ) : (
                                                    <button type="submit" className="bg-brand-600 text-white p-2.5 rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20"><CheckSquare size={18} /></button>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <MultiSelectUser
                                                    users={employees.length > 0 ? employees : (typeof window !== 'undefined' ? (window.employeesData || []) : [])}
                                                    selectedIds={data.assignee_ids}
                                                    onChange={(ids) => setData('assignee_ids', ids)}
                                                    label="Edit PIC"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Deadline</label>
                                                <input type="date" className="w-full text-sm font-bold border-gray-200 rounded-xl focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 px-4 py-2.5 bg-white" value={data.due_date} onChange={e => setData('due_date', e.target.value)} />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Edit Deskripsi</label>
                                            <textarea rows={4} className="w-full text-sm border-gray-200 rounded-xl focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 px-4 py-2.5 bg-white" value={data.description} onChange={e => setData('description', e.target.value)}></textarea>
                                        </div>

                                        <div className="flex justify-end pt-2">
                                            <button type="submit" className="bg-brand-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all flex items-center gap-2"><Save size={16} /> Simpan Perubahan</button>
                                        </div>
                                    </form>

                                </div>
                            )}
                        </div>
                    )}


                    {/* RESULT TAB - RESTORED WITH SAFETY GUARDS */}
                    {activeTab === 'result' && (
                        <div className="space-y-6 animate-fade-in-up">
                            {/* USER UPLOAD FORM */}
                            {canUploadWork ? (
                                <div className="space-y-4">
                                    {/* LINK SECTION */}
                                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                                        <h4 className="text-sm font-extrabold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-2"><IconLink size={16} /> Link Hasil Kerja</h4>
                                        <div className="flex gap-2">
                                            <input className="flex-1 text-sm rounded-xl border-blue-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 bg-white px-4 py-2.5" placeholder="Paste link Google Drive, Figma, dsb..." value={resultForm.data.result_link} onChange={e => resultForm.setData('result_link', e.target.value)} />
                                            <button onClick={handleSaveResultLink} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"><Save size={14} /> Simpan</button>
                                        </div>
                                        {card.result_link && (
                                            <div className="mt-2 flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
                                                <CheckCircle size={12} />
                                                <span>Link tersimpan: </span>
                                                <a href={card.result_link.startsWith('http') ? card.result_link : `https://${card.result_link}`} target="_blank" className="font-bold underline underline-offset-2 truncate max-w-[250px] hover:text-green-700 dark:hover:text-green-300">{card.result_link}</a>
                                            </div>
                                        )}
                                    </div>

                                    {/* FILE UPLOAD SECTION */}
                                    <div className="bg-gray-50/50 dark:bg-gray-800/30 p-5 rounded-2xl border border-gray-200 dark:border-gray-700">
                                        <h4 className="text-sm font-extrabold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2"><UploadCloud size={16} /> Upload File</h4>
                                        <label className="flex items-center justify-center gap-2 w-full text-xs bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 px-4 py-5 text-gray-400 dark:text-gray-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-400 dark:hover:border-blue-700 hover:text-blue-500 transition-colors cursor-pointer">
                                            <UploadCloud size={20} />
                                            <span>Klik untuk pilih file (maks 50MB per file)</span>
                                            <input type="file" multiple onChange={handleStageFiles} className="hidden" />
                                        </label>

                                        {/* STAGED FILES PREVIEW */}
                                        {stagedFiles.length > 0 && (
                                            <div className="mt-4">
                                                <label className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                                                    <Eye size={14} /> File Siap Upload ({stagedFiles.length}) — Periksa dulu sebelum dikirim
                                                </label>
                                                <div className="space-y-2">
                                                    {stagedFiles.map(staged => (
                                                        <div key={staged.id} className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50 px-3 py-2.5 rounded-xl">
                                                            {staged.previewUrl ? (
                                                                <img src={staged.previewUrl} alt={staged.name} className="w-10 h-10 rounded-lg object-cover border border-amber-200 dark:border-amber-700 flex-shrink-0" />
                                                            ) : (
                                                                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                                                                    <FileText size={18} className="text-amber-500" />
                                                                </div>
                                                            )}
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{staged.name}</p>
                                                                <p className="text-[10px] text-gray-400 dark:text-gray-500">{formatFileSize(staged.size)}</p>
                                                            </div>
                                                            <button
                                                                onClick={() => removeStagedFile(staged.id)}
                                                                className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition flex-shrink-0"
                                                                title="Hapus file ini"
                                                            >
                                                                <X size={16} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>

                                                <button
                                                    onClick={handleUploadFile}
                                                    disabled={uploadingStaged}
                                                    className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
                                                >
                                                    {uploadingStaged ? <><ReactLoading type="spin" color="#fff" height={16} width={16} /> Mengupload...</> : <><UploadCloud size={16} /> Upload {stagedFiles.length} File ke Server</>}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                // VIEW ADMIN
                                <div className="bg-gray-50/50 dark:bg-gray-900/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-700">
                                    <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Link Hasil Kerja</label>
                                    <div className="">
                                        {card.result_link ? <a href={card.result_link.startsWith('http') ? card.result_link : '#'} target="_blank" className="text-brand-600 font-bold underline decoration-brand-200 underline-offset-4 hover:text-brand-700 break-all">{card.result_link}</a> : <span className="text-sm text-gray-400 italic">Belum ada link hasil kerja.</span>}
                                    </div>

                                    {/* NOTES SECTION REMOVED PER USER REQUEST */}
                                </div>
                            )}

                            {/* GALLERY */}
                            <div>
                                <h4 className="text-sm font-extrabold text-gray-800 dark:text-white mb-4 flex items-center gap-2"><ImageIcon size={18} className="text-brand-500" /> File Terupload ({card.uploads?.length || 0})</h4>
                                {card.uploads?.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {card.uploads.map((file) => (
                                            <div key={file.id || Math.random()} className="group relative rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 shadow-sm overflow-hidden hover:shadow-md transition-all">
                                                <div className="absolute top-2 left-2 z-20 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-bold text-white flex items-center gap-1">
                                                    <User size={10} /> {file.user?.name || 'User'}
                                                </div>
                                                <div className="aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                                                    {typeof renderPreview === 'function' ? renderPreview(file) : <span className="text-xs">No Preview</span>}
                                                </div>
                                                <a href={file.webViewLink} target="_blank" className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-all duration-200 backdrop-blur-[2px]"><Eye size={24} className="mb-2" /><span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">Lihat File</span></a>
                                            </div>
                                        ))}
                                    </div>
                                ) : <div className="text-center py-12 bg-gray-50/50 dark:bg-gray-800/30 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 text-gray-400 text-sm flex flex-col items-center gap-2"><ImageIcon size={24} className="opacity-20" /><span>Belum ada file terupload.</span></div>}
                            </div>
                        </div>
                    )}
                </div>

                {/* FOOTER: ADMIN ACTIONS */}
                {canReview && (
                    <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md">
                        {/* STATUS TIM */}
                        <div className="mb-4">
                            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 block">Status Tim</label>
                            <div className="flex flex-wrap gap-2">
                                {card.assignees?.map(u => {
                                    if (!u) return null;
                                    const uStatus = u.pivot?.status || 'in_progress';
                                    const isDone = uStatus === 'submitted' || uStatus === 'approved';
                                    return (
                                        <div key={u.id || Math.random()} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold ${isDone ? 'bg-green-50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300' : 'bg-gray-50 border-gray-200 text-gray-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400'}`}>
                                            {isDone ? <CheckCircle size={12} /> : <Clock size={12} />}
                                            {u.name || 'Unknown'}
                                            <span className="uppercase text-[9px] opacity-70 ml-1">({uStatus === 'in_progress' ? 'Working' : 'Done'})</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* REVISION ONLY */}
                        {allAssigneesDone ? (
                            <form onSubmit={handleReject} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-red-100 dark:border-red-900/20 shadow-sm flex flex-col justify-between group hover:border-red-200 transition-colors">
                                <label className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider flex items-center gap-2 mb-2"><AlertCircle size={14} className="text-red-500" /> Revisi Pekerjaan</label>
                                <div className="flex gap-2">
                                    <input required placeholder="Jelaskan apa yang perlu diperbaiki..." className="flex-1 text-xs rounded-xl border-red-100 bg-red-50/10 focus:ring-red-500 focus:border-red-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500 px-3 py-2" value={rejectForm.data.revision_notes} onChange={e => rejectForm.setData('revision_notes', e.target.value)} />
                                    <button disabled={rejectForm.processing} className="bg-white border border-red-200 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-50 hover:border-red-300 transition-all shadow-sm">TOLAK</button>
                                </div>
                            </form>
                        ) : (
                            <div
                                onClick={() => Swal.fire({ icon: 'info', title: 'Belum Bisa Revisi', text: 'Semua karyawan harus menyelesaikan pekerjaan (klik Selesai Kerja) sebelum Anda bisa memberi revisi.', confirmButtonColor: '#2563EB' })}
                                className="bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 opacity-60 cursor-not-allowed"
                            >
                                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-2 mb-2"><AlertCircle size={14} className="text-gray-400" /> Revisi Pekerjaan</label>
                                <p className="text-xs text-gray-400 italic">⏳ Menunggu semua karyawan menyelesaikan pekerjaan...</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div >
    );
}