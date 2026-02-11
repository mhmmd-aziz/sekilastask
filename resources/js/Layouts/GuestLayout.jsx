import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white dark:bg-gray-900 overflow-hidden">
            {/* --- LEFT SIDE: BRANDING & IMAGE --- */}
            <div className="relative hidden md:flex flex-col justify-between p-12 bg-brand-900 text-white overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                    {/* Abstract Lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                        <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                </div>

                {/* Logo Area */}
                <div className="relative z-10">
                    <Link href="/">
                        <ApplicationLogo className="h-16 w-auto mb-8" />
                    </Link>
                </div>

                {/* Hero Text */}
                <div className="relative z-10 mt-auto mb-20 space-y-6">
                    <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
                        Manage Projects <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-purple-300">
                            Like a Pro.
                        </span>
                    </h1>
                    <p className="text-lg text-brand-100 max-w-md">
                        Streamline your workflow, track progress, and collaborate seamlessly with your team.
                    </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 text-sm text-brand-300/50">
                    &copy; 2026 Sekilas Creative Agency.
                </div>
            </div>

            {/* --- RIGHT SIDE: FORM --- */}
            <div className="flex flex-col justify-center items-center p-8 sm:p-12 md:p-24 bg-white dark:bg-gray-900 relative">
                {/* Mobile Logo */}
                <div className="md:hidden absolute top-8 left-8">
                    <Link href="/">
                        <ApplicationLogo className="h-12 w-auto" />
                    </Link>
                </div>

                <div className="w-full max-w-md space-y-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
