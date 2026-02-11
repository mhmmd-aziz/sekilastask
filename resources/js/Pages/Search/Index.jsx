import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import { Search, Folder, FileText, ArrowRight, Calendar, Info } from 'lucide-react';

export default function SearchIndex({ query, results }) {
    return (
        <AppLayout header={`Hasil Pencarian: "${query || ''}"`}>
            <Head title={`Search: ${query}`} />

            <div className="max-w-4xl mx-auto space-y-8 pb-20">

                {/* Search Header */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                    <div className="w-16 h-16 bg-brand-50 dark:bg-gray-700 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                        {results.length > 0 ? `Ditemukan ${results.length} hasil untuk "${query}"` : `Tidak ada hasil untuk "${query}"`}
                    </h1>
                    <p className="text-gray-500 max-w-lg mx-auto">
                        Menampilkan project dan kartu tugas yang cocok dengan kata kunci pencarian Anda.
                    </p>
                </div>

                {/* Results List */}
                {results.length > 0 ? (
                    <div className="space-y-4">
                        {results.map((item, index) => (
                            <Link
                                key={index}
                                href={item.url}
                                className="block group bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex items-start gap-5">
                                    <div className={`p-4 rounded-xl flex-shrink-0 ${item.type === 'project' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'}`}>
                                        {item.type === 'project' ? <Folder size={24} /> : <FileText size={24} />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800 dark:text-white group-hover:text-brand-600 transition-colors">
                                                    {item.title}
                                                </h3>
                                                <p className="text-sm font-medium text-gray-500 mb-2">{item.subtitle}</p>
                                            </div>
                                            <span className="text-xs font-mono text-gray-400 flex items-center gap-1 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-lg">
                                                <Calendar size={12} /> {item.date}
                                            </span>
                                        </div>

                                        {item.description && (
                                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 border-l-2 border-gray-200 dark:border-gray-600 pl-3">
                                                {item.description}...
                                            </p>
                                        )}

                                        <div className="flex items-center gap-1 text-sm font-bold text-brand-600 group-hover:gap-2 transition-all">
                                            Lihat Detail <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 mb-4">
                            <Info size={32} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Belum ada data</h3>
                        <p className="mt-1 text-gray-500">Coba kata kunci lain atau periksa ejaan Anda.</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
