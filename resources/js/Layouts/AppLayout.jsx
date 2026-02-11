import React, { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

import Swal from 'sweetalert2';
import { LayoutDashboard, Moon, Sun, LogOut, FolderKanban, Folder, ChevronDown, User as UserIcon, HardDrive, CheckCircle, TrendingUp } from 'lucide-react';
import clsx from 'clsx';
import ApplicationLogo from '@/Components/ApplicationLogo';
import NotificationDropdown from '@/Components/NotificationDropdown';


export default function AppLayout({ children, header }) {

    const { projects_menu, auth } = usePage().props;


    const [isRecentProjectsOpen, setIsRecentProjectsOpen] = useState(true);


    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ||
                (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
        return false;
    });


    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    // SweetAlert2 Toast Listener
    const { flash = {} } = usePage().props;

    useEffect(() => {
        if (flash.success || flash.error) {
            const Toast = Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.addEventListener('mouseenter', Swal.stopTimer);
                    toast.addEventListener('mouseleave', Swal.resumeTimer);
                }
            });

            Toast.fire({
                icon: flash.success ? 'success' : 'error',
                title: flash.success || flash.error
            });
        }
    }, [flash]);

    // Global Navigation Loader
    const [isNavigating, setIsNavigating] = useState(false);

    useEffect(() => {
        const removeStart = router.on('start', () => setIsNavigating(true));
        const removeFinish = router.on('finish', () => setIsNavigating(false));

        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    return (
        <div className="min-h-screen bg-brand-50 flex transition-colors duration-300">
            {/* GLOBAL LOADER OVERLAY */}
            {/* GLOBAL LOADER OVERLAY */}
            {isNavigating && (
                <div className="fixed inset-0 z-[60] bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center animate-fade-in">
                    <div className="flex flex-col items-center gap-4">
                        <ApplicationLogo className="w-20 h-20 animate-pulse drop-shadow-xl" />
                        <span className="text-sm font-bold text-brand-600 dark:text-brand-400 animate-pulse tracking-widest uppercase">Memuat...</span>
                    </div>
                </div>
            )}

            {/* --- SIDEBAR --- */}
            <aside className="w-72 flex-shrink-0 bg-brand-900 text-white flex flex-col shadow-2xl z-20 transition-all duration-300">
                <div className="h-20 flex items-center px-8 border-b border-brand-800 bg-brand-950/50">
                    {/* Force Dark Mode for Logo in Dark Sidebar */}
                    <div className="w-32">
                        <ApplicationLogo className="w-full" />
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    <NavLink href={route('dashboard')} active={route().current('dashboard')} icon={<LayoutDashboard size={20} />}>
                        Dashboard
                    </NavLink>

                    {/* Menu Karyawan: Aktivitas Selesai */}
                    {auth.user.role === 'employee' && (
                        <NavLink
                            href={route('employee.completed')}
                            active={route().current('employee.completed')}
                            icon={<CheckCircle size={20} />}
                        >
                            Aktivitas Selesai
                        </NavLink>
                    )}

                    {/* MENU PROJECT DINAMIS (COLLAPSIBLE) */}
                    <div className="pt-4 pb-2">
                        <button
                            onClick={() => setIsRecentProjectsOpen(!isRecentProjectsOpen)}
                            className="w-full flex items-center justify-between px-4 mb-2 text-xs font-semibold text-brand-200 uppercase tracking-wider hover:text-white transition-colors group"
                        >
                            <span>Recent Projects</span>
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${isRecentProjectsOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        <div className={`space-y-1 overflow-hidden transition-all duration-300 ${isRecentProjectsOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                            {projects_menu && projects_menu.length > 0 ? (
                                projects_menu.map((project) => (
                                    <Link
                                        key={project.id}
                                        href={route('tasks.show', project.uuid)}
                                        className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${route().current('tasks.show', project.uuid)
                                            ? 'bg-brand-700 text-white shadow-md'
                                            : 'text-brand-100 hover:bg-brand-500 hover:text-white'
                                            }`}
                                    >
                                        <Folder size={16} className={route().current('tasks.show', project.uuid) ? 'text-white' : 'text-brand-200'} />
                                        <span className="truncate">{project.name}</span>
                                    </Link>
                                ))
                            ) : (
                                <div className="px-4 py-2 text-xs text-brand-300 italic">
                                    Belum ada project.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Menu Admin: Tim & Karyawan + Projects */}
                    {auth.user.role === 'admin' && (
                        <div className="pt-4 border-t border-brand-500 mt-2 space-y-1">
                            <NavLink href={route('projects.index')} active={route().current('projects.*')} icon={<FolderKanban size={20} />}>
                                Projects
                            </NavLink>
                            <NavLink href={route('team.index')} active={route().current('team.index')} icon={<FolderKanban size={20} />}>
                                Tim & Karyawan
                            </NavLink>
                            <NavLink href={route('admin.files.index')} active={route().current('admin.files.index')} icon={<HardDrive size={20} />}>
                                File Gallery
                            </NavLink>
                            <NavLink href={route('performance.index')} active={route().current('performance.index')} icon={<TrendingUp size={20} />}>
                                Kinerja
                            </NavLink>
                        </div>
                    )}
                </nav>

                <div className="p-5 border-t border-brand-800 bg-brand-950/30">
                    <div className="flex items-center gap-4 mb-4 p-3 rounded-xl bg-brand-800/40 border border-brand-700/50">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-sm font-bold text-white shadow-lg overflow-hidden border-2 border-brand-500/30">
                            {auth.user.avatar ? (
                                <img src={`/storage/${auth.user.avatar}`} alt={auth.user.name} className="w-full h-full object-cover" />
                            ) : (
                                auth.user.name.charAt(0)
                            )}
                        </div>
                        <div className="text-sm overflow-hidden">
                            <p className="font-bold truncate text-white">{auth.user.name}</p>
                            <p className="text-xs text-brand-300 capitalize">{auth.user.role}</p>
                        </div>
                    </div>

                    <Link href={route('profile.edit')} className="w-full flex items-center justify-center gap-2 text-xs font-bold text-brand-300 hover:text-white transition py-2.5 px-2 rounded-lg hover:bg-brand-800 border border-transparent hover:border-brand-700 mb-2">
                        <UserIcon size={14} /> PROFILE SAYA
                    </Link>

                    <Link href={route('logout')} method="post" as="button" className="w-full flex items-center justify-center gap-2 text-xs font-bold text-red-300 hover:text-white transition py-2.5 px-2 rounded-lg hover:bg-red-500/20 border border-transparent hover:border-red-500/30">
                        <LogOut size={14} /> KELUAR APLIKASI
                    </Link>
                </div>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header Navbar */}
                <header className="bg-white dark:bg-gray-800 shadow-sm flex items-center justify-between px-8 py-4 transition-colors duration-300 flex-shrink-0 min-h-[4rem] z-30 relative">
                    <div className="flex-1 text-xl font-semibold text-gray-800 dark:text-white hidden md:block">
                        {header}
                    </div>

                    {/* GLOBAL SEARCH */}
                    <div className="flex-1 max-w-lg mx-4 relative">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Cari project atau tugas... (Tekan Enter)"
                                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border-none rounded-xl focus:ring-2 focus:ring-brand-500 focus:bg-white dark:focus:bg-gray-600 dark:text-white transition-all text-sm shadow-sm"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        const query = e.target.value;
                                        if (query.trim().length > 0) {
                                            router.visit(route('search.index', { q: query }));
                                        }
                                    }
                                }}
                            />
                        </div>

                    </div>

                    {/* Toggle Dark Mode */}
                    <div className="flex items-center gap-2 ml-4">
                        <NotificationDropdown />

                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>
                </header>

                {/* Content Scrollable */}
                <div className="flex-1 overflow-y-auto p-8 dark:bg-gray-900">
                    {children}
                </div>
            </main>
        </div>
    );
}

// Komponen Helper Navigasi
function NavLink({ href, active, icon, children }) {
    return (
        <Link
            href={href}
            className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                active
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-900/20"
                    : "text-brand-300 hover:bg-brand-800 hover:text-white"
            )}
        >
            {active && <div className="absolute inset-y-0 left-0 w-1 bg-white/20 rounded-r-full" />}
            <span className={clsx("transition-transform duration-200", active ? "translate-x-1" : "group-hover:translate-x-1")}>
                {icon}
            </span>
            <span>{children}</span>
        </Link>
    );
}

