import React, { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, router } from '@inertiajs/react';
import { Columns, List, Calendar as CalendarIcon, ChartGantt, PieChart, UploadCloud } from 'lucide-react';
import Swal from 'sweetalert2';
import BoardView from '@/Components/BoardView';
import ListView from '@/Components/ListView';
import TimelineView from '@/Components/TimelineView';
import CalendarView from '@/Components/CalendarView';
import ScheduleView from '@/Components/ScheduleView';
import ProjectDashboard from '@/Components/ProjectDashboard';
import CardModal from '@/Components/CardModal';

export default function Board({ task, employees = [] }) {
    const [localSteps, setLocalSteps] = useState(task.steps);
    const [viewMode, setViewMode] = useState('board'); // 'board' | 'list' | 'timeline' | 'calendar' | 'dashboard'
    const [selectedCard, setSelectedCard] = useState(null);

    // Sync Data Realtime
    useEffect(() => {
        setLocalSteps(task.steps);

        // Update active modal data if open
        if (selectedCard) {
            let foundCard = null;
            for (const step of task.steps) {
                const found = step.cards.find(c => c.id === selectedCard.id);
                if (found) {
                    foundCard = found;
                    break;
                }
            }
            if (foundCard) setSelectedCard(foundCard);
        }
    }, [task]);

    if (typeof window !== 'undefined') window.employeesData = employees;

    const handleToggleStatus = () => {
        Swal.fire({
            title: task.status === 'completed' ? 'Buka Kembali Project?' : 'Selesaikan Project?',
            text: task.status === 'completed' ? 'Project akan kembali aktif.' : 'Project akan ditandai selesai dan muncul di laporan.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#2563EB',
            confirmButtonText: task.status === 'completed' ? 'Ya, Buka Kembali!' : 'Ya, Selesaikan!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('tasks.status', task.uuid));
            }
        });
    };

    // Calculate Progress Stats from localSteps (Realtime Optimistic)
    const totalTasks = localSteps.reduce((acc, step) => acc + step.cards.length, 0);

    // Granular Progress Calculation
    let totalProgressSum = 0;
    let totalCompletedSteps = 0;
    const maxSeq = localSteps.length - 1;
    const totalPossibleSteps = totalTasks * maxSeq;

    localSteps.forEach((step, index) => {
        const count = step.cards.length;
        if (count === 0) return;

        if (['Selesai', 'Done', 'Finish'].includes(step.name)) {
            totalProgressSum += (count * 100);
            totalCompletedSteps += (count * maxSeq);
        } else {
            // Calculate percentage based on step position
            const percent = maxSeq > 0 ? (index / maxSeq) * 100 : 0;
            // Cap at 95% for intermediate steps
            totalProgressSum += (count * Math.min(95, percent));
            totalCompletedSteps += (count * index);
        }
    });

    const completedTasks = localSteps.reduce((acc, step) => {
        return ['Selesai', 'Done', 'Finish'].includes(step.name) ? acc + step.cards.length : acc;
    }, 0);

    // Calculate percentage for progress bar (override task.progress for realtime feel)
    const realtimeProgress = totalTasks > 0 ? Math.round(totalProgressSum / totalTasks) : 0;

    return (
        <AppLayout header={
            <div className="flex flex-col w-full gap-4 pb-2">
                <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-xl text-gray-800 dark:text-gray-200">{task.name}</span>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${task.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                            {task.status === 'completed' ? 'SELESAI' : 'AKTIF'}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* PROJECT CONTROLS */}
                        <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl shadow-inner">
                            <button
                                onClick={() => setViewMode('board')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'board' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <Columns size={14} /> Papan
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <List size={14} /> Daftar
                            </button>
                            <button
                                onClick={() => setViewMode('timeline')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'timeline' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <ChartGantt size={14} /> Linimasa
                            </button>
                            <button
                                onClick={() => setViewMode('calendar')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'calendar' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <CalendarIcon size={14} /> Kalender
                            </button>
                            <button
                                onClick={() => setViewMode('schedule')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'schedule' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <UploadCloud size={14} /> Brief
                            </button>
                            <button
                                onClick={() => setViewMode('dashboard')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'dashboard' ? 'bg-white dark:bg-gray-600 text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                            >
                                <PieChart size={14} /> Dasbor
                            </button>
                        </div>

                        {/* STATUS BUTTON */}
                        <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 mx-1"></div>

                        <button
                            onClick={handleToggleStatus}
                            className={`px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all border flex items-center gap-2 ${task.status === 'completed' ? 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50' : 'bg-green-600 text-white border-green-600 hover:bg-green-700'}`}
                        >
                            {task.status === 'completed' ? 'Buka Kembali' : 'Selesaikan'}
                        </button>
                    </div>
                </div>

                {/* PROGRESS BAR & STATS */}
                <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <span>Progress Penyelesaian</span>
                        <span>{totalCompletedSteps} / {totalPossibleSteps > 0 ? totalPossibleSteps : 0} Tahapan ({realtimeProgress}%)</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-1000 ${realtimeProgress >= 100 ? 'bg-green-500' : 'bg-brand-500'}`}
                            style={{ width: `${realtimeProgress}%` }}
                        ></div>
                    </div>
                    <div className="flex justify-between text-[9px] text-gray-400">
                        <span>{completedTasks} dari {totalTasks} Kartu Selesai Sepenuhnya</span>
                    </div>
                </div>
            </div>
        }>
            <Head title={task.name} />

            {viewMode === 'board' ? (
                <BoardView
                    task={task}
                    localSteps={localSteps}
                    setLocalSteps={setLocalSteps}
                    employees={employees}
                    selectedCard={selectedCard}
                    setSelectedCard={setSelectedCard}
                />
            ) : viewMode === 'list' ? (
                <ListView
                    task={task}
                    localSteps={localSteps}
                    setLocalSteps={setLocalSteps}
                    employees={employees}
                    selectedCard={selectedCard}
                    setSelectedCard={setSelectedCard}
                />
            ) : viewMode === 'timeline' ? (
                <TimelineView
                    task={task}
                    localSteps={localSteps}
                    employees={employees}
                    selectedCard={selectedCard}
                    setSelectedCard={setSelectedCard}
                />
            ) : viewMode === 'calendar' ? (
                <CalendarView
                    task={task}
                    employees={employees}
                />
            ) : viewMode === 'schedule' ? (
                <ScheduleView task={task} />
            ) : (
                <ProjectDashboard task={task} />
            )}

            {selectedCard && <CardModal card={selectedCard} task={task} employees={employees} onClose={() => setSelectedCard(null)} />}
        </AppLayout>
    );
}