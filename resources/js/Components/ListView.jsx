import React, { useState } from 'react';
import { Calendar, CheckCircle2, MoreHorizontal, User as UserIcon, Plus } from 'lucide-react';
import { router } from '@inertiajs/react';
import MultiSelectUser from '@/Components/MultiSelectUser';
import CardModal from '@/Components/CardModal';

export default function ListView({ task, localSteps, setLocalSteps, employees, selectedCard, setSelectedCard }) {
    const [addingCardInStep, setAddingCardInStep] = useState(null);
    const [newCardTitle, setNewCardTitle] = useState('');

    const handleQuickAdd = (e, stepId) => {
        e.preventDefault();
        if (!newCardTitle.trim()) return;

        router.post(route('cards.store'), {
            task_id: task.id, step_id: stepId, title: newCardTitle,
        }, {
            onSuccess: () => {
                setNewCardTitle('');
                setAddingCardInStep(stepId); // Keep focus or keep adding
            },
            preserveScroll: true
        });
    };

    return (
        <div className="p-6 min-h-[calc(100vh-8rem)] bg-white dark:bg-gray-900">
            {/* Header Table */}
            <div className="grid grid-cols-12 gap-4 border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 text-xs font-bold text-gray-500 uppercase tracking-wider sticky top-0 bg-white dark:bg-gray-900 z-10">
                <div className="col-span-6 pl-2">Nama Tugas</div>
                <div className="col-span-3">Penanggung Jawab</div>
                <div className="col-span-2">Tenggat Waktu</div>
                <div className="col-span-1"></div>
            </div>

            {localSteps.map((step) => (
                <div key={step.id} className="mb-8 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2 group">
                        <h3 className="font-extrabold text-lg text-brand-900 dark:text-white flex items-center gap-2">
                            {step.name}
                            <span className="text-xs font-normal text-gray-400">({step.cards.length})</span>
                        </h3>
                    </div>

                    <div className="divide-y divide-gray-100 dark:divide-gray-800 border-t border-gray-100 dark:border-gray-800">
                        {step.cards.map((card) => (
                            <div
                                key={card.id}
                                className="grid grid-cols-12 gap-4 py-3 items-center hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors group cursor-pointer"
                                onClick={(e) => {
                                    // Don't open if clicking checkbox or action
                                    if (e.target.closest('.no-modal')) return;
                                    setSelectedCard(card);
                                }}
                            >
                                {/* Task Name */}
                                <div className="col-span-6 pl-2 flex items-center gap-3">
                                    <button className="no-modal text-gray-300 hover:text-green-500 transition-colors">
                                        <CheckCircle2 size={18} />
                                    </button>
                                    <span className="font-medium text-gray-800 dark:text-gray-200 text-sm group-hover:text-brand-600 transition-colors">{card.title}</span>
                                    {card.uploads && card.uploads.length > 0 && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 rounded border border-green-200">File</span>}
                                </div>

                                {/* Assignee */}
                                <div className="col-span-3">
                                    {card.assignee ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-brand-200 dark:bg-brand-800 text-brand-700 dark:text-brand-300 flex items-center justify-center text-[10px] font-bold">
                                                {card.assignee.name.charAt(0)}
                                            </div>
                                            <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{card.assignee.name}</span>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-gray-400 italic flex items-center gap-1"><UserIcon size={12} /> -</span>
                                    )}
                                </div>

                                {/* Due Date */}
                                <div className="col-span-2">
                                    {card.due_date ? (
                                        <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 w-fit ${new Date(card.due_date) < new Date() ? 'text-red-600 bg-red-50' : 'text-gray-500 bg-gray-100 dark:bg-gray-800'}`}>
                                            <Calendar size={12} /> {new Date(card.due_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-gray-300">-</span>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="col-span-1 flex justify-end pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="no-modal text-gray-400 hover:text-brand-600 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Inline Add Task */}
                        <div className="py-2 pl-2">
                            {addingCardInStep === step.id ? (
                                <form onSubmit={(e) => handleQuickAdd(e, step.id)} className="flex items-center gap-3 animate-fade-in pl-8">
                                    <input
                                        autoFocus
                                        className="w-1/2 text-sm border-0 border-b border-brand-300 focus:border-brand-500 focus:ring-0 bg-transparent px-0 py-1"
                                        placeholder="Tulis tugas baru lalu tekan Enter..."
                                        value={newCardTitle}
                                        onChange={e => setNewCardTitle(e.target.value)}
                                        onBlur={() => !newCardTitle && setAddingCardInStep(null)}
                                    />
                                    <button type="submit" className="text-xs bg-brand-600 text-white px-3 py-1 rounded-lg">Simpan</button>
                                </form>
                            ) : (
                                <button
                                    onClick={() => setAddingCardInStep(step.id)}
                                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-brand-600 hover:bg-gray-50 dark:hover:bg-gray-800 px-2 py-1.5 rounded-lg transition-all w-full text-left"
                                >
                                    <Plus size={16} /> Tambah tugas
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
