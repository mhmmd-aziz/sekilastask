import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { CheckCircle, Clock, AlertCircle, FileText, User } from 'lucide-react';

export default function ProjectDashboard({ task }) {
    // 1. Calculate Stats
    const allCards = task.steps.flatMap(s => s.cards);
    const totalCards = allCards.length;

    // Asumsi: Step terakhir adalah "Selesai" atau "Done"
    const doneStep = task.steps.find(s => s.name.toLowerCase().includes('selesai') || s.name.toLowerCase().includes('done'));
    const completedCards = doneStep ? doneStep.cards.length : 0;
    const progress = totalCards > 0 ? Math.round((completedCards / totalCards) * 100) : 0;

    // 2. Chart Data: Cards per Step
    const statusData = task.steps.map(step => ({
        name: step.name,
        count: step.cards.length
    }));

    // 3. Chart Data: Cards per Assignee
    const assigneeMap = {};
    allCards.forEach(card => {
        const name = card.assignee ? card.assignee.name : 'Unassigned';
        assigneeMap[name] = (assigneeMap[name] || 0) + 1;
    });
    const assigneeData = Object.keys(assigneeMap).map(name => ({
        name,
        value: assigneeMap[name]
    }));

    // Colors for Charts
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

    // 4. Upcoming Deadlines (Next 5)
    const upcomingDeadlines = allCards
        .filter(c => c.due_date && new Date(c.due_date) >= new Date())
        .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
        .slice(0, 5);

    return (
        <div className="p-6 h-full overflow-y-auto bg-gray-50 dark:bg-gray-900">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Dasbor Proyek: {task.name}</h2>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><FileText size={24} /></div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Total Tugas</p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-white">{totalCards}</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-full"><CheckCircle size={24} /></div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Selesai</p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-white">{completedCards}</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-full"><Clock size={24} /></div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Sedang Berjalan</p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-white">{totalCards - completedCards}</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="w-12 h-12 relative flex items-center justify-center">
                        <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 36 36">
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#eee" strokeWidth="4" />
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#4ade80" strokeWidth="4" strokeDasharray={`${progress}, 100`} />
                        </svg>
                        <span className="absolute text-xs font-bold text-gray-700 dark:text-gray-200">{progress}%</span>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Progres</p>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Penyelesaian</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* 1. Bar Chart: Tasks per Status */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-gray-700 dark:text-white mb-4">Distribusi Status Tugas</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 2. Pie Chart: Workload by Assignee */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-gray-700 dark:text-white mb-4">Beban Kerja Tim</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={assigneeData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {assigneeData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none' }} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-700 dark:text-white mb-4 flex items-center gap-2"><AlertCircle size={18} className="text-orange-500" /> Tenggat Waktu Terdekat</h3>
                <div className="space-y-3">
                    {upcomingDeadlines.length > 0 ? upcomingDeadlines.map(card => (
                        <div key={card.id} className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-750 rounded-lg border border-gray-100 dark:border-gray-700 transition">
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${new Date(card.due_date) < new Date() ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800 dark:text-white">{card.title}</p>
                                    <p className="text-xs text-gray-500">{card.step_name}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`text-xs px-2 py-1 rounded font-medium ${new Date(card.due_date) < new Date() ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
                                    {new Date(card.due_date).toLocaleDateString()}
                                </span>
                                {card.assignee && (
                                    <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-[10px] font-bold text-brand-700" title={card.assignee.name}>
                                        {card.assignee.name.charAt(0)}
                                    </div>
                                )}
                            </div>
                        </div>
                    )) : (
                        <p className="text-gray-400 text-sm italic text-center py-4">Tidak ada tugas dengan tenggat waktu dekat.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
