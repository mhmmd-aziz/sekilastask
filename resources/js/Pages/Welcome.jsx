import { Link, Head } from '@inertiajs/react';
import { ArrowRight, Menu, X, Globe, BarChart3, Users, Layout, Smartphone } from 'lucide-react';
import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Welcome({ auth }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-brand-500 selection:text-white">

                {/* --- HEADER --- */}
                <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm text-white py-4 px-6 md:px-12 transition-all">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            {/* <div className="bg-brand-600 p-1 rounded-sm"> */}
                            <ApplicationLogo className="h-8 w-auto" />
                            {/* </div> */}
                            <span className="font-bold text-lg tracking-wide uppercase">CREATIVE AGENCY</span>
                        </div>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest text-gray-300">
                            <Link href="#" className="hover:text-brand-500 transition">HOME</Link>
                            <Link href="#" className="hover:text-brand-500 transition">ABOUT US</Link>
                            <Link href="#" className="hover:text-brand-500 transition">PAGE</Link>
                            <Link href="#" className="hover:text-brand-500 transition">BLOG</Link>
                            <Link href="#" className="hover:text-brand-500 transition">SERVICES</Link>
                            <Link href="#" className="hover:text-brand-500 transition">CONTACT US</Link>
                        </nav>

                        {/* CTA & Mobile Menu */}
                        <div className="flex items-center gap-4">
                            <span className="hidden lg:block text-xs font-medium text-gray-400">contact@sekilas.agency</span>
                            <Link
                                href={route('login')}
                                className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105"
                            >
                                Get Talk
                            </Link>
                            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                {isMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Nav */}
                    {isMenuOpen && (
                        <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-800 p-6 flex flex-col gap-4 text-center">
                            <Link href="#" className="text-gray-300 hover:text-brand-500">HOME</Link>
                            <Link href="#" className="text-gray-300 hover:text-brand-500">ABOUT US</Link>
                            <Link href="#" className="text-gray-300 hover:text-brand-500">SERVICES</Link>
                            <Link href="#" className="text-gray-300 hover:text-brand-500">CONTACT</Link>
                        </div>
                    )}
                </header>

                {/* --- HERO SECTION --- */}
                <section className="relative h-screen flex items-center px-6 md:px-12 pt-20 overflow-hidden">
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                            alt="Office Meeting"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-brand-900/80 mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2">
                        <div className="text-white space-y-6">
                            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] uppercase tracking-tight">
                                <span className="text-2xl md:text-3xl font-bold block mb-2 tracking-normal normal-case opacity-90 text-brand-200">Lets Improve Your</span>
                                Business Results
                            </h1>
                            <p className="text-gray-200 text-lg md:text-xl max-w-lg leading-relaxed">
                                Transform your business with data-driven strategies and creative solutions that drive real growth.
                            </p>
                            <div className="pt-4">
                                <Link
                                    href={route('register')}
                                    className="inline-block bg-brand-600 hover:bg-brand-500 text-white px-10 py-4 rounded-full font-extrabold text-lg transition-transform hover:scale-105 shadow-xl shadow-brand-600/30"
                                >
                                    Go Now
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- LATEST PROJECTS --- */}
                <section className="py-24 px-6 md:px-12 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest border-b-4 border-brand-600 inline-block pb-2 text-gray-900">
                                Latest Projects
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <ProjectCard
                                title="Digital Marketing"
                                image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                delay="0"
                            />
                            <ProjectCard
                                title="Market Analysis"
                                image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                delay="100"
                            />
                            <ProjectCard
                                title="Offline Marketing"
                                image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                delay="200"
                            />
                            <ProjectCard
                                title="SEO Marketing"
                                image="https://images.unsplash.com/photo-1572021335469-31706a17aaef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                delay="300"
                            />
                        </div>
                    </div>
                </section>

                {/* --- FOOTER --- */}
                <footer className="py-12 bg-gray-900 text-white border-t border-gray-800">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4 opacity-50">
                            <ApplicationLogo className="h-6 w-auto grayscale" />
                            <span className="font-bold text-sm tracking-wide uppercase">SEKILAS CREATIVE AGENCY</span>
                        </div>
                        <p className="text-gray-500 text-sm">© 2026 Sekilas Creative Agency. All rights reserved.</p>
                    </div>
                </footer>

            </div>
        </>
    );
}

function ProjectCard({ title, image, delay }) {
    return (
        <div
            className="group relative h-[350px] rounded-[2.5rem] overflow-hidden shadow-lg cursor-pointer transition-transform hover:-translate-y-2 duration-500"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="absolute inset-0 bg-gray-200">
                <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

            {/* Pill Label */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                <span className="bg-brand-600 text-white font-extrabold text-sm px-6 py-3 rounded-full hover:bg-brand-500 transition-colors shadow-lg shadow-brand-600/30">
                    {title.split('\n').map((line, i) => (
                        <span key={i} className="block text-center whitespace-normal max-w-[120px] leading-tight">{line}</span>
                    ))}
                    {/* Simplified for single line title passed in props */}
                    {title}
                </span>
            </div>
        </div>
    );
}
