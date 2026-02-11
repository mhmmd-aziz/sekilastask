import React, { useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronRight } from 'lucide-react';

export default function TimelineView({ task, localSteps, employees, selectedCard, setSelectedCard }) {
    const containerRef = useRef(null);

    // 1. Generate Date Range (This Month + Next Month)
    const today = new Date();
    const startDate = new Date(today.getFullYear(), today.getMonth(), 1); // Start of this month
    const endDate = new Date(today.getFullYear(), today.getMonth() + 2, 0); // End of next month

    // Generate Array of Days
    const days = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        days.push(new Date(d));
    }

    // Helper: Calculate Left Offset and Width for a Card
    const calculatePosition = (cardStart, cardEnd) => {
        const start = cardStart ? new Date(cardStart) : new Date(cardEnd || new Date()); // Fallback if no start
        // if no due date, assume 1 day duration
        const end = cardEnd ? new Date(cardEnd) : new Date(start);

        // Boundaries
        if (end < startDate || start > endDate) return null; // Out of view

        const dayWidth = 40; // px per day
        const offsetDays = Math.max(0, (start - startDate) / (1000 * 60 * 60 * 24));
        const durationDays = Math.max(1, (end - start) / (1000 * 60 * 60 * 24) + 1);

        return {
            left: offsetDays * dayWidth,
            width: durationDays * dayWidth
        };
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* LEFT SIDEBAR: SECTIONS */}
            <div className="w-64 shrink-0 border-r border-gray-200 dark:border-gray-700 overflow-y-auto bg-white dark:bg-gray-900 z-20 shadow-lg">
                <div className="h-12 border-b border-gray-200 dark:border-gray-700 flex items-center px-4 font-bold text-gray-500 uppercase text-xs tracking-wider sticky top-0 bg-white dark:bg-gray-900 z-30">
                    Bagian & Tugas
                </div>
                <div className="pb-10">
                    {localSteps.map(step => (
                        <div key={step.id}>
                            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 font-bold text-gray-700 dark:text-gray-200 text-sm flex justify-between items-center sticky top-0 z-10">
                                <span>{step.name}</span>
                                <span className="text-xs bg-gray-200 text-gray-600 px-1.5 rounded">{step.cards.length}</span>
                            </div>
                            {step.cards.map(card => (
                                <div
                                    key={card.id}
                                    onClick={() => setSelectedCard(card)}
                                    className="px-4 py-2 border-b border-gray-50 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-300 hover:bg-brand-50 dark:hover:bg-brand-900/20 cursor-pointer truncate flex items-center gap-2 h-10"
                                >
                                    {card.assignee ? (
                                        <div className="w-5 h-5 rounded-full bg-brand-200 text-brand-700 flex items-center justify-center text-[9px] font-bold shrink-0">{card.assignee.name.charAt(0)}</div>
                                    ) : <div className="w-5 h-5 rounded-full border border-dashed border-gray-300 shrink-0"></div>}
                                    <span className="truncate">{card.title}</span>
                                </div>
                            ))}
                            {/* Empty Row for spacing */}
                            {step.cards.length === 0 && <div className="h-10"></div>}
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT: TIMELINE GRID */}
            <div className="flex-1 overflow-auto relative scrollbar-thin scrollbar-thumb-gray-300" ref={containerRef}>
                <div className="min-w-max">
                    {/* DATES HEADER */}
                    <div className="h-12 border-b border-gray-200 dark:border-gray-700 flex sticky top-0 bg-white dark:bg-gray-900 z-10">
                        {days.map((day, i) => {
                            const isFirstOfMonth = day.getDate() === 1 || i === 0;
                            const isToday = day.toDateString() === new Date().toDateString();
                            return (
                                <div
                                    key={i}
                                    className={`w-[40px] shrink-0 border-r border-gray-100 dark:border-gray-800 flex flex-col justify-center items-center text-[10px] ${isToday ? 'bg-amber-50 dark:bg-amber-900/10' : ''}`}
                                >
                                    {isFirstOfMonth && (
                                        <span className="absolute top-0 left-0 ml-1 mt-0.5 font-bold text-gray-400 uppercase tracking-widest text-[9px] whitespace-nowrap">
                                            {day.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                                        </span>
                                    )}
                                    <span className={`font-medium ${isToday ? 'text-amber-600 font-bold' : 'text-gray-500'}`}>
                                        {day.getDate()}
                                    </span>
                                    <span className="text-[9px] text-gray-300">{day.toLocaleDateString('id-ID', { weekday: 'narrow' })}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* GRID ROWS */}
                    <div>
                        {localSteps.map(step => (
                            <div key={step.id}>
                                {/* SECTION ROW BG */}
                                <div className="h-[37px] bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700 w-full relative">
                                    {/* Grid Lines */}
                                    {days.map((_, i) => <div key={i} className="absolute top-0 bottom-0 border-r border-gray-100 dark:border-gray-800 w-[40px]" style={{ left: i * 40 }}></div>)}
                                </div>

                                {/* CARD ROWS */}
                                {step.cards.map(card => {
                                    const pos = calculatePosition(card.start_date, card.due_date);
                                    return (
                                        <div key={card.id} className="h-10 border-b border-gray-50 dark:border-gray-800 relative w-full hover:bg-gray-50/50 transition-colors">
                                            {/* Grid Lines */}
                                            {days.map((_, i) => <div key={i} className="absolute top-0 bottom-0 border-r border-gray-100 dark:border-gray-800 w-[40px]" style={{ left: i * 40 }}></div>)}

                                            {/* BAR */}
                                            {pos && (
                                                <div
                                                    onClick={() => setSelectedCard(card)}
                                                    className={`absolute top-1.5 bottom-1.5 rounded-md shadow-sm border border-brand-300 dark:border-brand-700 cursor-pointer hover:shadow-md transition-all group overflow-hidden flex items-center px-2
                                                        ${new Date(card.due_date) < new Date() && !card.completed ? 'bg-red-100 border-red-300' : 'bg-brand-100 dark:bg-brand-900'}
                                                    `}
                                                    style={{ left: pos.left, width: pos.width }}
                                                >
                                                    <span className="text-[10px] font-bold text-brand-800 dark:text-brand-200 truncate whitespace-nowrap">
                                                        {card.title}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                                {/* Spacing if empty */}
                                {step.cards.length === 0 && <div className="h-10 border-b border-gray-50 relative"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
