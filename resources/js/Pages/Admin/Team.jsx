import React, { useState } from 'react';
import Swal from 'sweetalert2';
import AppLayout from '@/Layouts/AppLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react'; // Tambah usePage
import { UserPlus, Users, Mail, Shield, Trash2, Edit2, X, Save, Clock, FileText } from 'lucide-react';

export default function Team({ employees }) {
    const { errors: globalErrors } = usePage().props; // Ambil error global (untuk Edit)
    const [editingUser, setEditingUser] = useState(null);
    const [historyUser, setHistoryUser] = useState(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '', email: '', password: '', role: 'employee'
    });

    // EDIT FORM STATE
    const [editName, setEditName] = useState('');
    const [editEmail, setEditEmail] = useState('');
    const [editRole, setEditRole] = useState('employee');
    const [editPassword, setEditPassword] = useState('');

    const handleAddUser = (e) => {
        e.preventDefault();
        post(route('users.store'), {
            onSuccess: () => reset(),
        });
    };

    const startEdit = (user) => {
        setEditingUser(user.id);
        setEditName(user.name);
        setEditEmail(user.email);
        setEditRole(user.role);
        setEditPassword('');
    };

    const handleUpdateUser = (e) => {
        e.preventDefault();
        router.put(route('users.update', editingUser), {
            name: editName,
            email: editEmail,
            role: editRole,
            password: editPassword || null
        }, {
            onSuccess: () => setEditingUser(null)
        });
    };

    const handleDeleteUser = (userId) => {
        Swal.fire({
            title: 'Hapus Karyawan?',
            text: "Akses login akan dicabut dan data tidak bisa dikembalikan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('users.destroy', userId));
            }
        });
    };

    return (
        <AppLayout header="Manajemen Tim">
            <Head title="Tim & Karyawan" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* FORM REKRUT (KIRI) */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg shadow-brand-900/5 border border-white/20 sticky top-10 backdrop-blur-sm">
                        <div className="flex items-center gap-4 mb-8 text-brand-700">
                            <div className="p-3 bg-brand-50 dark:bg-brand-900/30 rounded-xl shadow-inner"><UserPlus size={24} /></div>
                            <div>
                                <h2 className="font-extrabold text-xl text-gray-800 dark:text-white tracking-tight">Tambah User</h2>
                                <p className="text-xs text-gray-500 font-medium">Admin atau Karyawan</p>
                            </div>
                        </div>

                        <form onSubmit={handleAddUser} className="space-y-5">
                            <div>
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Nama Lengkap</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full text-sm px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all dark:bg-gray-900 dark:text-white" placeholder="John Doe" />
                                {errors.name && <div className="text-red-500 text-xs mt-1 font-medium">{errors.name}</div>}
                            </div>
                            <div>
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Email Profesional</label>
                                <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="w-full text-sm px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all dark:bg-gray-900 dark:text-white" placeholder="john@company.com" />
                                {errors.email && <div className="text-red-500 text-xs mt-1 font-medium">{errors.email}</div>}
                            </div>
                            <div>
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Peran (Role)</label>
                                <select value={data.role} onChange={e => setData('role', e.target.value)} className="w-full text-sm px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all dark:bg-gray-900 dark:text-white">
                                    <option value="employee">Karyawan (Employee)</option>
                                    <option value="admin">Administrator</option>
                                </select>
                                {errors.role && <div className="text-red-500 text-xs mt-1 font-medium">{errors.role}</div>}
                            </div>
                            <div>
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Password Awal</label>
                                <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} className="w-full text-sm px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all dark:bg-gray-900 dark:text-white" placeholder="••••••••" />
                                {errors.password && <div className="text-red-500 text-xs mt-1 font-medium">{errors.password}</div>}
                            </div>

                            <button type="submit" disabled={processing} className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-600/30 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2 mt-2">
                                <UserPlus size={18} /> Tambah User
                            </button>
                        </form>
                    </div>
                </div>

                {/* LIST KARYAWAN (KANAN) */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-8 pl-2">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-1 bg-brand-500 rounded-full"></div>
                            <div>
                                <h3 className="text-2xl font-extrabold text-gray-800 dark:text-white">
                                    Daftar Tim
                                </h3>
                                <p className="text-sm text-gray-500">Kelola akses dan karyawan</p>
                            </div>
                        </div>
                        <span className="text-xs font-bold bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300 px-4 py-1.5 rounded-full border border-brand-200 dark:border-brand-800">{employees.length} Active Members</span>
                    </div>

                    <div className="grid gap-5">
                        {employees.map((emp) => (
                            <div key={emp.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:shadow-brand-900/5 transition-all duration-300 relative group overflow-hidden">
                                {editingUser === emp.id ? (
                                    <form onSubmit={handleUpdateUser} className="flex gap-4 items-center w-full animate-fade-in relative z-20">
                                        <div className="flex-1 space-y-3">
                                            <div>
                                                <input className="text-sm p-3 bg-white border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rounded-xl w-full dark:bg-gray-900 dark:text-white transition-all shadow-sm" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Nama" autoFocus />
                                                {globalErrors.name && <div className="text-red-500 text-[10px] mt-1">{globalErrors.name}</div>}
                                            </div>
                                            <div>
                                                <input className="text-sm p-3 bg-white border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rounded-xl w-full dark:bg-gray-900 dark:text-white transition-all shadow-sm" value={editEmail} onChange={e => setEditEmail(e.target.value)} placeholder="Email" />
                                                {globalErrors.email && <div className="text-red-500 text-[10px] mt-1">{globalErrors.email}</div>}
                                            </div>
                                            <div>
                                                <select value={editRole} onChange={e => setEditRole(e.target.value)} className="text-sm p-3 bg-white border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rounded-xl w-full dark:bg-gray-900 dark:text-white transition-all shadow-sm">
                                                    <option value="employee">Karyawan</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                                {globalErrors.role && <div className="text-red-500 text-[10px] mt-1">{globalErrors.role}</div>}
                                            </div>
                                            <div>
                                                <input className="text-sm p-3 bg-white border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 rounded-xl w-full dark:bg-gray-900 dark:text-white transition-all shadow-sm" value={editPassword} onChange={e => setEditPassword(e.target.value)} placeholder="Password Baru (Opsional)" />
                                                {globalErrors.password && <div className="text-red-500 text-[10px] mt-1">{globalErrors.password}</div>}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <button type="submit" className="p-3 bg-brand-600 text-white rounded-xl hover:bg-brand-700 shadow-lg shadow-brand-500/20"><Save size={18} /></button>
                                            <button type="button" onClick={() => setEditingUser(null)} className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200"><X size={18} /></button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-50 to-transparent dark:from-brand-900/20 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform"></div>

                                        <div className="flex items-center gap-5 relative z-10">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 shadow-lg shadow-brand-500/30 flex items-center justify-center text-white font-extrabold text-2xl cursor-default transform group-hover:rotate-3 transition-transform overflow-hidden">
                                                {emp.avatar ? (
                                                    <img src={`/storage/${emp.avatar}`} alt={emp.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    emp.name.charAt(0)
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg text-gray-800 dark:text-white group-hover:text-brand-600 transition-colors">{emp.name}</h4>
                                                <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mt-1">
                                                    <span className="flex items-center gap-1.5"><Mail size={14} className="text-brand-400" /> {emp.email}</span>
                                                    <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-gray-700 px-2.5 py-0.5 rounded-md text-slate-600 dark:text-gray-300 uppercase tracking-wide text-[10px] border border-slate-200 dark:border-gray-600"><Shield size={10} /> {emp.role}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* ACTION BUTTONS: Now visible on hover with better styling */}
                                        <div className="absolute right-6 top-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 z-20">
                                            <button onClick={() => setHistoryUser(emp)} className="w-9 h-9 flex items-center justify-center text-brand-600 bg-brand-50 hover:bg-brand-600 hover:text-white rounded-xl transition-all shadow-sm" title="Riwayat Tugas"><Clock size={16} /></button>
                                            <button onClick={() => startEdit(emp)} className="w-9 h-9 flex items-center justify-center text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all shadow-sm" title="Edit Profil"><Edit2 size={16} /></button>
                                            <button onClick={() => handleDeleteUser(emp.id)} className="w-9 h-9 flex items-center justify-center text-rose-500 bg-rose-50 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-sm" title="Hapus Karyawan"><Trash2 size={16} /></button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                        {employees.length === 0 && (
                            <div className="text-center py-20 bg-slate-50 dark:bg-gray-800/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-gray-700">
                                <Users size={40} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-gray-400 font-medium">Belum ada karyawan yang bergabung.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* HISTORY MODAL */}
                {historyUser && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                        <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden border border-gray-200 dark:border-gray-700">
                            <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between bg-gray-50 dark:bg-gray-900">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                        <Clock size={20} className="text-brand-600" /> Riwayat Tugas: {historyUser.name}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-1">Total {historyUser.cards?.length || 0} tugas dikerjakan</p>
                                </div>
                                <button onClick={() => setHistoryUser(null)}><X size={20} className="text-gray-500 hover:text-red-500" /></button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-0">
                                {historyUser.cards && historyUser.cards.length > 0 ? (
                                    <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {historyUser.cards.sort((a, b) => b.id - a.id).map(card => (
                                            <div key={card.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition flex justify-between items-start group">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${card.step?.name === 'Selesai' || card.step?.name === 'Done' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-brand-100 text-brand-700 border-brand-200'}`}>
                                                            {card.step?.name || 'Unknown'}
                                                        </span>
                                                        <span className="text-[10px] text-gray-400">TASK-{card.id}</span>
                                                    </div>
                                                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm">{card.title}</h4>
                                                    {card.due_date && <div className="text-xs text-gray-400 mt-1 flex items-center gap-1"><Clock size={10} /> Deadline: {new Date(card.due_date).toLocaleDateString()}</div>}
                                                </div>
                                                <div className="text-right">
                                                    {card.result_link && <a href={card.result_link} target="_blank" className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100 flex items-center gap-1 hover:underline"><FileText size={10} /> Link Hasil</a>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-64 text-gray-300">
                                        <Clock size={48} className="mb-2 opacity-50" />
                                        <p>Belum ada riwayat tugas.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </AppLayout>
    );
}