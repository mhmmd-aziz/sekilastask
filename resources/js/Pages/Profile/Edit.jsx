import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { User, Shield, AlertTriangle } from 'lucide-react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AppLayout header="Pengaturan Akun">
            <Head title="Profile" />

            <div className="max-w-7xl mx-auto space-y-6">

              
                <div className="relative rounded-3xl overflow-hidden bg-brand-900 shadow-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-900 opacity-90"></div>
                    <div className="relative z-10 p-10 text-white">
                        <h2 className="text-3xl font-extrabold mb-2">Profile Saya</h2>
                        <p className="text-brand-100 text-lg">Kelola informasi pribadi dan keamanan akun Anda.</p>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-10 w-32 h-32 rounded-full bg-indigo-500/30 blur-2xl pointer-events-none"></div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* LEFT COLUMN: PRIMARY PROFILE INFO */}
                    <div className="xl:col-span-2 space-y-8">
                        {/* Profile Details Card */}
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <User size={120} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-brand-50 dark:bg-brand-900/20 text-brand-600 rounded-2xl">
                                        <User size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Informasi Pribadi</h3>
                                </div>

                                <UpdateProfileInformationForm
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                    className="max-w-full"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: SECURITY & DANGER */}
                    <div className="space-y-8">
                        {/* Password Card */}
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Shield size={120} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-2xl">
                                        <Shield size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Keamanan Password</h3>
                                </div>

                                <UpdatePasswordForm className="max-w-full" />
                            </div>
                        </div>

                        {/* Delete Account Card */}
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-red-100 dark:border-red-900/30 relative overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-2xl">
                                        <AlertTriangle size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-red-600 dark:text-red-400">Area Berbahaya</h3>
                                </div>

                                <DeleteUserForm className="max-w-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
