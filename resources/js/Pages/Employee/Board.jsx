import React, { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, usePage } from '@inertiajs/react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Calendar, User, Lock, LayoutDashboard, PieChart, Check, Clock, AlertCircle } from 'lucide-react';
import CardModal from '@/Components/CardModal';
import CalendarView from '@/Components/CalendarView';
import ProjectDashboard from '@/Components/ProjectDashboard';
import ScheduleView from '@/Components/ScheduleView';

export default function EmployeeBoard({ task }) {
    const { auth } = usePage().props;
    const [localSteps, setLocalSteps] = useState(task.steps);
    const [selectedCard, setSelectedCard] = useState(null);
    const [currentView, setCurrentView] = useState('board'); // 'board' | 'calendar' | 'dashboard' | 'schedule'

    // Sync Data Realtime
    useEffect(() => {
        setLocalSteps(task.steps);
    }, [task]);

    // FILTER: Hanya tampilkan kartu milik user yang login (baik sebagai PIC Utama atau Tim)
    const isMyCard = (card) => {
        return card.assignee_id === auth.user.id ||
            (card.assignees && card.assignees.some(u => u.id === auth.user.id));
    };

    const onDragEnd = () => { return; };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const isOverdue = (dateString) => {
        if (!dateString) return false;
        const today = new Date();
        const due = new Date(dateString);
        return due < today;
    };

    return (
        <AppLayout header={
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white leading-tight">
                        {task.name}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Papan Tugas Saya</p>
                </div>

                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl shadow-inner">
                    <button
                        onClick={() => setCurrentView('board')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${currentView === 'board' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-600 dark:text-brand-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                    >
                        <LayoutDashboard size={16} /> Board
                    </button>
                    <button
                        onClick={() => setCurrentView('calendar')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${currentView === 'calendar' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-600 dark:text-brand-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                    >
                        <Calendar size={16} /> Kalender
                    </button>
                    <button
                        onClick={() => setCurrentView('schedule')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${currentView === 'schedule' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-600 dark:text-brand-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                    >
                        <Clock size={16} /> Brief
                    </button>
                    <button
                        onClick={() => setCurrentView('dashboard')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${currentView === 'dashboard' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-600 dark:text-brand-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                    >
                        <PieChart size={16} /> Statistik
                    </button>
                </div>
            </div>
        }>
            <Head title={`Tugas Saya - ${task.name}`} />

            {currentView === 'board' && (
                <div className="h-full overflow-x-auto pb-4 px-2">
                    <DragDropContext onDragEnd={onDragEnd}>
                        <div className="flex gap-6 h-full min-w-max pb-2">
                            {localSteps.map((step) => (
                                <div key={step.id} className="w-80 flex flex-col bg-gray-50/50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 backdrop-blur-sm max-h-full shadow-sm">

                                    {/* Header Kolom */}
                                    <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white/50 dark:bg-gray-800/50 rounded-t-2xl">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-brand-500 ring-4 ring-brand-100 dark:ring-brand-900/30"></div>
                                            <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm uppercase tracking-wide">{step.name}</h3>
                                        </div>
                                        <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">
                                            Read Only
                                        </span>
                                    </div>

                                    <Droppable droppableId={step.id.toString()}>
                                        {(provided, snapshot) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.droppableProps}
                                                className={`flex-1 p-3 overflow-y-auto min-h-[150px] transition-colors ${snapshot.isDraggingOver ? 'bg-red-50/50 dark:bg-red-900/10' : ''}`}
                                            >
                                                {step.cards.filter(isMyCard).map((card, index) => (
                                                    <Draggable
                                                        key={card.id}
                                                        draggableId={card.id.toString()}
                                                        index={index}
                                                        isDragDisabled={true}
                                                    >
                                                        {(provided) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                onClick={() => setSelectedCard(card)}
                                                                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-3 border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700 transition-all group relative overflow-hidden"
                                                                style={provided.draggableProps.style}
                                                            >
                                                                <div className="absolute top-0 left-0 w-1 h-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                                                <div className="flex justify-between items-start mb-2">
                                                                    <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">{card.title}</h4>
                                                                    <Lock size={14} className="text-gray-300 dark:text-gray-600 group-hover:text-brand-500 transition-colors" />
                                                                </div>

                                                                <div className="flex flex-wrap gap-2 mt-3 items-center">
                                                                    {/* Avatar */}
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-[10px] ring-2 ring-white dark:ring-gray-700 overflow-hidden">
                                                                            {auth.user.avatar ? (
                                                                                <img src={`/storage/${auth.user.avatar}`} alt={auth.user.name} className="w-full h-full object-cover" />
                                                                            ) : (
                                                                                auth.user.name.charAt(0)
                                                                            )}
                                                                        </div>
                                                                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium truncate max-w-[80px]">{auth.user.name}</span>
                                                                    </div>
                                                                </div>

                                                                <div className="mt-3 flex items-center justify-between border-t border-gray-50 dark:border-gray-700/50 pt-2">
                                                                    {card.due_date ? (
                                                                        <span className={`flex items-center gap-1.5 text-[10px] font-medium px-2 py-1 rounded-full ${isOverdue(card.due_date) ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>
                                                                            <Calendar size={12} /> {formatDate(card.due_date)}
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-[10px] text-gray-300 dark:text-gray-600 flex items-center gap-1">
                                                                            <Clock size={12} /> -
                                                                        </span>
                                                                    )}

                                                                    <div className="flex gap-1">
                                                                        {card.revision_notes && (
                                                                            <span className="flex items-center gap-1 text-[10px] bg-orange-50 text-orange-600 px-2 py-1 rounded-full border border-orange-100 dark:bg-orange-900/20 dark:border-orange-900/30 font-semibold">
                                                                                <AlertCircle size={10} /> Revisi
                                                                            </span>
                                                                        )}
                                                                        {card.uploads?.length > 0 && (
                                                                            <span className="flex items-center gap-1 text-[10px] bg-green-50 text-green-600 px-2 py-1 rounded-full border border-green-100 dark:bg-green-900/20 dark:border-green-900/30 font-semibold">
                                                                                <Check size={10} /> Uploaded
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}

                                                {step.cards.filter(isMyCard).length === 0 && (
                                                    <div className="flex flex-col items-center justify-center py-8 text-gray-400 opacity-50">
                                                        <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mb-2"></div>
                                                        <p className="text-[10px] uppercase font-medium">Kosong</p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            ))}
                        </div>
                    </DragDropContext>
                </div>
            )}

            {currentView === 'calendar' && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <CalendarView task={task} />
                </div>
            )}

            {currentView === 'schedule' && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <ScheduleView task={task} readOnly={true} />
                </div>
            )}

            {currentView === 'dashboard' && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <ProjectDashboard task={task} />
                </div>
            )}

            {/* Modal */}
            {selectedCard && (
                <CardModal
                    card={selectedCard}
                    task={task}
                    onClose={() => setSelectedCard(null)}
                />
            )}
        </AppLayout>
    );
}
