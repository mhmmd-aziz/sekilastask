import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, addMonths, subMonths, isSameMonth, isSameDay, isToday, parseISO } from 'date-fns';
import { id } from 'date-fns/locale'; // Indonesian locale
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, User } from 'lucide-react';
import CardModal from '@/Components/CardModal';

export default function CalendarView({ task, employees = [] }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedCard, setSelectedCard] = useState(null);

    // Flatten all cards from all steps
    const allCards = task.steps.flatMap(step => step.cards.map(card => ({ ...card, step_name: step.name })));

    // Calendar Navigation
    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const goToToday = () => setCurrentMonth(new Date());

    // Generate Days
    const renderHeader = () => {
        return (
            <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex items-center gap-4">
                    <button onClick={goToToday} className="text-sm font-medium px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-200">
                        Hari Ini
                    </button>
                    <div className="flex items-center gap-2">
                        <button onClick={prevMonth} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400">
                            <ChevronLeft size={20} />
                        </button>
                        <button onClick={nextMonth} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white capitalize">
                        {format(currentMonth, 'MMMM yyyy', { locale: id })}
                    </h2>
                </div>

                {/* Legend / Filter Placeholder */}
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-500"></span> Tugas</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Selesai</span>
                </div>
            </div>
        );
    };

    const renderDays = () => {
        const dateFormat = "EEEE";
        const days = [];
        let startDate = startOfWeek(currentMonth, { weekStartsOn: 1 }); // Start Monday

        for (let i = 0; i < 7; i++) {
            days.push(
                <div key={i} className="text-center text-xs font-bold text-gray-500 uppercase py-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                    {format(addDays(startDate, i), dateFormat, { locale: id })}
                </div>
            );
        }
        return <div className="grid grid-cols-7 mb-2">{days}</div>;
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
        const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

        const dateFormat = "d";
        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = "";

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, dateFormat);
                const cloneDay = day;
                const isCurrentMonth = isSameMonth(day, monthStart);
                const isTodayDate = isToday(day);

                // Find cards for this day
                const dayCards = allCards.filter(card => {
                    if (!card.due_date) return false;
                    return isSameDay(parseISO(card.due_date), day);
                });

                days.push(
                    <div
                        key={day}
                        className={`min-h-[120px] border border-gray-100 dark:border-gray-800 p-2 relative group transition-colors flex flex-col gap-1
                            ${!isCurrentMonth ? "bg-gray-50/50 dark:bg-gray-900/40 text-gray-400" : "bg-white dark:bg-gray-900"}
                            ${isTodayDate ? "bg-blue-50/30 dark:bg-blue-900/10" : ""}
                        `}
                    >
                        {/* Date Number */}
                        <div className={`flex justify-between items-start mb-1`}>
                            <span className={`text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full ${isTodayDate ? 'bg-brand-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                                {formattedDate}
                            </span>
                            {isTodayDate && <span className="text-[10px] font-bold text-brand-600 uppercase">Hari Ini</span>}
                        </div>

                        {/* Cards List */}
                        <div className="flex flex-col gap-1 overflow-y-auto max-h-[100px] scrollbar-hide">
                            {dayCards.map(card => (
                                <div
                                    key={card.id}
                                    onClick={() => setSelectedCard(card)}
                                    className={`
                                        cursor-pointer text-xs px-2 py-1.5 rounded border border-l-4 shadow-sm hover:shadow transition-all truncate
                                        ${card.step_name === 'Selesai' /* Example generic check */
                                            ? 'bg-green-50 border-green-200 border-l-green-500 text-green-700'
                                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 border-l-brand-500 text-gray-700 dark:text-gray-200'}
                                    `}
                                >
                                    <span className="font-medium">{card.title}</span>
                                    {card.assignee && (
                                        <div className="flex items-center gap-1 mt-0.5 opacity-75">
                                            <div className="w-3 h-3 rounded-full bg-gray-200 flex items-center justify-center text-[6px]">{card.assignee.name.charAt(0)}</div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Hover Add Button (Placeholder functional) */}
                        <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 bg-gray-100 hover:bg-brand-50 hover:text-brand-600 rounded-full transition text-gray-400 text-xs flex items-center gap-1">
                            <Plus size={14} />
                        </button>
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div key={day} className="grid grid-cols-7">{days}</div>
            );
            days = [];
        }
        return <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">{rows}</div>;
    };

    return (
        <div className="p-6 h-full flex flex-col bg-white dark:bg-gray-900 overflow-y-auto">
            {renderHeader()}
            {renderDays()}
            {renderCells()}

            {selectedCard && (
                <CardModal
                    card={selectedCard}
                    task={task}
                    onClose={() => setSelectedCard(null)}
                />
            )}
        </div>
    );
}
