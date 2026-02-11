import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, MoreHorizontal, Calendar, Trash2, Columns, X, Clock, Save, Lock, CheckCircle, AlertCircle, Check } from 'lucide-react';
import CardModal from '@/Components/CardModal';
import MultiSelectUser from '@/Components/MultiSelectUser';
import { router } from '@inertiajs/react';

export default function BoardView({ task, localSteps, setLocalSteps, employees, selectedCard, setSelectedCard }) {

    // State UI
    const [isAddingColumn, setIsAddingColumn] = useState(false);
    const [colName, setColName] = useState('');
    const [colAssignee, setColAssignee] = useState([]);
    const [colDays, setColDays] = useState('');

    // State Edit Kolom
    const [editingColumn, setEditingColumn] = useState(null);
    const [editColName, setEditColName] = useState('');
    const [editColAssignee, setEditColAssignee] = useState([]);
    const [editColDays, setEditColDays] = useState('');

    const [addingCardInStep, setAddingCardInStep] = useState(null);
    const [cardTitle, setCardTitle] = useState('');
    const [cardDueDate, setCardDueDate] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // HANDLER KOLOM
    const handleAddColumn = (e) => {
        e.preventDefault();
        if (!colName.trim()) return;
        router.post(route('steps.store'), {
            task_id: task.id, name: colName,
            default_assignee_ids: colAssignee,
            default_days: colDays || null
        }, { onSuccess: () => { setColName(''); setColAssignee([]); setColDays(''); setIsAddingColumn(false); } });
    };

    const handleDeleteColumn = (stepId) => {
        Swal.fire({
            title: 'Hapus Kolom?',
            text: "Semua kartu di dalam kolom ini akan ikut terhapus!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, Hapus!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('steps.destroy', stepId));
            }
        });
    };

    const startEditColumn = (step) => {
        setEditingColumn(step.id);
        setEditColName(step.name);
        // Load Assignees
        const currentAssignees = step.default_assignees?.map(u => u.id) || [];
        if (currentAssignees.length === 0 && step.default_assignee_id) {
            currentAssignees.push(step.default_assignee_id);
        }
        setEditColAssignee(currentAssignees);
        setEditColDays(step.default_days || '');
    };

    const handleUpdateColumn = (e) => {
        e.preventDefault();
        router.put(route('steps.update', editingColumn), {
            name: editColName,
            default_assignee_ids: editColAssignee,
            default_days: editColDays || null
        }, { onSuccess: () => setEditingColumn(null) });
    };

    // HANDLER KARTU
    const openAddCardForm = (stepId) => {
        setAddingCardInStep(stepId);
        setCardTitle('');
        setCardDueDate('');
    };

    const submitCard = (e) => {
        e.preventDefault();
        if (!cardTitle.trim()) return;
        setIsSaving(true);
        router.post(route('cards.store'), {
            task_id: task.id, step_id: addingCardInStep, title: cardTitle, due_date: cardDueDate
        }, {
            onSuccess: () => { setAddingCardInStep(null); setCardTitle(''); setCardDueDate(''); setIsSaving(false); },
            onError: () => setIsSaving(false),
            preserveScroll: true
        });
    };

    // DRAG DROP
    const onDragEnd = (result) => {
        const { destination, source } = result;
        if (!destination) return;
        if (destination.droppableId === source.droppableId && destination.index === source.index) return;

        const startStepIndex = localSteps.findIndex(s => s.id.toString() === source.droppableId);
        const finishStepIndex = localSteps.findIndex(s => s.id.toString() === destination.droppableId);

        if (startStepIndex === -1 || finishStepIndex === -1) return;

        const newSteps = [...localSteps];
        const sourceCards = Array.from(newSteps[startStepIndex].cards || []);
        const [movedCard] = sourceCards.splice(source.index, 1);

        if (source.droppableId === destination.droppableId) {
            sourceCards.splice(destination.index, 0, movedCard);
            newSteps[startStepIndex].cards = sourceCards;
        } else {
            const finishCards = Array.from(newSteps[finishStepIndex].cards || []);
            finishCards.splice(destination.index, 0, movedCard);
            newSteps[startStepIndex].cards = sourceCards;
            newSteps[finishStepIndex].cards = finishCards;
        }
        setLocalSteps(newSteps);
        router.put(route('cards.move', movedCard.uuid), { step_id: destination.droppableId }, { preserveScroll: true, onSuccess: () => router.reload({ only: ['task'] }) });
    };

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
        <div className="h-full overflow-x-auto pb-4 bg-slate-50 dark:bg-gray-900 min-h-[calc(100vh-8rem)] scrollbar-thin scrollbar-thumb-brand-200 dark:scrollbar-thumb-gray-700">
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex items-start gap-6 h-full min-w-max px-6 py-6">
                    {localSteps.map((step) => (
                        <div key={step.id} className="w-80 flex flex-col max-h-full shrink-0">

                            {/* COLUMN HEADER */}
                            <div className="mb-4 px-1 flex justify-between items-center group relative bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 p-4 rounded-2xl border border-gray-200/60 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="flex items-center gap-3">
                                    <div className="w-3.5 h-3.5 rounded-full bg-brand-500 ring-4 ring-brand-50 dark:ring-brand-900/20 shadow-sm"></div>
                                    <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-sm uppercase tracking-wider">{step.name}</h3>
                                    <span className="text-[10px] font-bold bg-white dark:bg-gray-700 text-gray-400 dark:text-gray-300 px-2.5 py-0.5 rounded-full border border-gray-100 dark:border-gray-600 shadow-sm">{step.cards.length}</span>
                                </div>
                                <button onClick={() => startEditColumn(step)} className="text-gray-300 hover:text-brand-600 opacity-0 group-hover:opacity-100 transition"><MoreHorizontal size={18} /></button>

                                {/* MODAL EDIT KOLOM */}
                                {editingColumn === step.id && (
                                    <div className="mb-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-2xl shadow-brand-900/10 border border-brand-100 z-10 w-[320px] -ml-2 absolute top-14 left-0 animate-scale-in">
                                        <h4 className="text-xs font-bold uppercase mb-3 text-brand-500 tracking-wider">Edit Kolom</h4>
                                        <form onSubmit={handleUpdateColumn} className="space-y-3">
                                            <input autoFocus className="w-full text-sm p-2.5 rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:bg-gray-700 dark:text-white transition-all" value={editColName} onChange={e => setEditColName(e.target.value)} placeholder="Nama kolom" />
                                            <div className="flex gap-2">
                                                <div className="w-2/3">
                                                    <MultiSelectUser
                                                        users={employees}
                                                        selectedIds={editColAssignee}
                                                        onChange={setEditColAssignee}
                                                        label="Edit PIC"
                                                    />
                                                </div>
                                                <div className="w-1/3">
                                                    {/* Days input removed per user request */}
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-700 mt-2">
                                                <button type="button" onClick={() => handleDeleteColumn(step.id)} className="text-xs text-red-500 hover:bg-red-50 p-2 rounded-lg flex items-center gap-1 transition-colors"><Trash2 size={14} /> Hapus</button>
                                                <div className="flex gap-2">
                                                    <button type="button" onClick={() => setEditingColumn(null)} className="text-xs text-gray-500 hover:bg-gray-100 px-3 py-2 rounded-lg font-bold transition-colors">Batal</button>
                                                    <button type="submit" className="text-xs bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-500/20 transition-all font-bold"><Save size={14} /> Simpan</button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                )}
                            </div>

                            {/* COLUMN INFO / DEFAULTS */}
                            {(step.default_assignees?.length > 0 || step.default_assignee || step.default_days) && (
                                <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-white/40 dark:bg-gray-800/40 px-3 py-2 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 mb-4 flex-wrap mx-1 backdrop-blur-sm">
                                    {step.default_assignees && step.default_assignees.length > 0 ? (
                                        <div className="flex -space-x-1.5 hover:space-x-0 transition-all duration-300">
                                            {step.default_assignees.map(u => (
                                                <div key={u.id} className="w-6 h-6 rounded-full bg-white text-brand-700 flex items-center justify-center font-bold text-[9px] border-2 border-white shadow-sm overflow-hidden transform hover:scale-110 hover:z-10 transition-transform" title={u.name}>
                                                    {u.avatar ? <img src={`/storage/${u.avatar}`} alt={u.name} className="w-full h-full object-cover" /> : u.name.charAt(0)}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        step.default_assignee && <div className="flex items-center gap-1.5"><div className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-[9px] border border-white shadow-sm overflow-hidden">{step.default_assignee.avatar ? <img src={`/storage/${step.default_assignee.avatar}`} alt={step.default_assignee.name} className="w-full h-full object-cover" /> : step.default_assignee.name.charAt(0)}</div><span className="truncate max-w-[80px] font-bold text-gray-600">{step.default_assignee.name}</span></div>
                                    )}

                                    {step.default_days && <div className="flex items-center gap-1 border-l border-gray-300 pl-2 dark:border-gray-600 text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-md"><Clock size={10} /><span>+{step.default_days} Hari</span></div>}
                                </div>
                            )}

                            {/* CARDS CONTAINER */}
                            <div className="flex flex-col bg-gray-50/50 dark:bg-gray-800/30 rounded-3xl max-h-full overflow-hidden border border-transparent dark:border-gray-700/50 hover:border-gray-200 transition-colors duration-300">
                                <Droppable droppableId={step.id.toString()}>
                                    {(provided, snapshot) => (
                                        <div ref={provided.innerRef} {...provided.droppableProps} className={`flex-1 p-2.5 overflow-y-auto min-h-[50px] scrollbar-hide transition-colors ${snapshot.isDraggingOver ? 'bg-brand-50/50 dark:bg-blue-900/10' : ''}`}>
                                            {step.cards?.length > 0 && step.cards.map((card, index) => {
                                                if (!card) return null;
                                                return (
                                                    <Draggable key={card.id} draggableId={card.id.toString()} index={index}>
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                onClick={() => setSelectedCard(card)}
                                                                className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100/80 dark:border-gray-700/50 mb-3 group hover:shadow-lg hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-900 transition-all duration-300 cursor-pointer relative overflow-hidden"
                                                                style={provided.draggableProps.style}
                                                            >
                                                                <div className="absolute top-0 left-0 w-1 h-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                                {/* <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-3xl -mr-4 -mt-4 pointer-events-none"></div> */}

                                                                <div className="flex justify-between items-start mb-2.5">
                                                                    {/* ID Removed per user request */}
                                                                </div>

                                                                <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-4 leading-snug group-hover:text-brand-700 transition-colors">{card.title}</h4>

                                                                <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-700/50 pt-3 mt-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="flex -space-x-1.5 overflow-hidden ring-2 ring-white dark:ring-gray-800 rounded-full hover:space-x-0 transition-all">
                                                                            {card.assignees && card.assignees.length > 0 ? (
                                                                                card.assignees.map((assignee, i) => (
                                                                                    <div key={assignee.id || i} className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-[9px] text-white font-bold overflow-hidden shadow-sm" title={assignee.name}>
                                                                                        {assignee.avatar ? <img src={`/storage/${assignee.avatar}`} alt={assignee.name} className="w-full h-full object-cover" /> : assignee.name.charAt(0)}
                                                                                    </div>
                                                                                ))
                                                                            ) : card.assignee ? (
                                                                                <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-[9px] text-white font-bold overflow-hidden shadow-sm" title={card.assignee.name}>
                                                                                    {card.assignee.avatar ? <img src={`/storage/${card.assignee.avatar}`} alt={card.assignee.name} className="w-full h-full object-cover" /> : card.assignee.name.charAt(0)}
                                                                                </div>
                                                                            ) : (
                                                                                <div className="w-6 h-6 rounded-full border border-dashed border-gray-300 flex items-center justify-center text-[10px] text-gray-400 bg-gray-50" title="Belum ada PIC">?</div>
                                                                            )}
                                                                        </div>
                                                                        {card.assignees && card.assignees.length > 0 && <span className="text-[10px] font-medium text-gray-500 truncate max-w-[70px]">{card.assignees[0].name.split(' ')[0]}{card.assignees.length > 1 ? ` +${card.assignees.length - 1}` : ''}</span>}
                                                                    </div>

                                                                    <div className="flex gap-1.5 items-center">
                                                                        {card.revision_notes && (
                                                                            <span className="flex items-center gap-1 text-[10px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-md border border-amber-100 dark:bg-amber-900/20 dark:border-amber-900/30 font-bold" title="Ada Revisi">
                                                                                <AlertCircle size={10} />
                                                                            </span>
                                                                        )}
                                                                        {card.uploads && card.uploads.length > 0 && (
                                                                            <span className="flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md border border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-900/30 font-bold" title="Ada File">
                                                                                <Check size={10} />
                                                                            </span>
                                                                        )}
                                                                        {(card.due_date || card.start_date) && (
                                                                            <span className={`text-[10px] px-2 py-0.5 rounded-md border flex items-center gap-1 font-bold ${isOverdue(card.due_date) ? 'bg-red-50 text-red-600 border-red-100 dark:bg-red-900/20 dark:text-red-400' : 'bg-gray-50 text-gray-500 border-gray-100 dark:bg-gray-700 dark:text-gray-400'}`}>
                                                                                <Calendar size={10} />
                                                                                {card.due_date ? (
                                                                                    <>
                                                                                        {formatDate(card.due_date)}
                                                                                        {(() => {
                                                                                            const today = new Date();
                                                                                            today.setHours(0, 0, 0, 0);
                                                                                            const due = new Date(card.due_date);
                                                                                            due.setHours(0, 0, 0, 0);
                                                                                            const diffTime = due - today;
                                                                                            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Round up for days

                                                                                            if (diffDays < 0) return <span className="ml-1 text-[9px] text-red-600 uppercase">({Math.abs(diffDays)} Hari Lalu)</span>;
                                                                                            if (diffDays === 0) return <span className="ml-1 text-[9px] text-red-600 uppercase">(Hari Ini)</span>;
                                                                                            return <span className="ml-1 text-[9px] opacity-70">({diffDays} Hari Lagi)</span>;
                                                                                        })()}
                                                                                    </>
                                                                                ) : formatDate(card.start_date)}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                )
                                            })}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                                <div className="p-3">
                                    {addingCardInStep === step.id ? (
                                        <form onSubmit={submitCard} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg border-2 border-brand-100/50 animate-scale-in">
                                            <input autoFocus className="w-full text-sm font-bold border-none p-0 mb-4 focus:ring-0 dark:bg-gray-800 dark:text-white placeholder:text-gray-300 placeholder:font-bold text-gray-800" placeholder="Judul tugas baru..." value={cardTitle} onChange={e => setCardTitle(e.target.value)} />
                                            <div className="flex gap-2 mb-4">
                                                <input type="date" className="text-xs border rounded-lg p-2 w-full dark:bg-gray-700 dark:text-white" value={cardDueDate} onChange={e => setCardDueDate(e.target.value)} />
                                            </div>
                                            <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                                                <button type="button" onClick={() => setAddingCardInStep(null)} className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-all"><X size={18} /></button>
                                                <button type="submit" disabled={isSaving} className="bg-brand-600 text-white text-xs font-bold px-5 py-2 rounded-xl hover:bg-brand-700 shadow-lg shadow-brand-500/20 transition-all transform hover:scale-105">{isSaving ? '...' : 'Simpan'}</button>
                                            </div>
                                        </form>
                                    ) : (
                                        <button onClick={() => openAddCardForm(step.id)} className="w-full py-3 text-center text-gray-400 hover:text-brand-600 hover:bg-white dark:hover:bg-gray-700/50 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-transparent hover:border-brand-100 hover:shadow-sm"><Plus size={16} /> Tambah Tugas</button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="shrink-0 w-80 px-2">
                        {!isAddingColumn ?
                            <button onClick={() => setIsAddingColumn(true)} className="w-full py-8 bg-gray-50/50 hover:bg-white border-2 border-dashed border-gray-200 hover:border-brand-300 rounded-2xl text-gray-400 hover:text-brand-600 font-bold flex flex-col items-center justify-center gap-3 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-full bg-white border-2 border-dashed border-gray-200 group-hover:border-brand-300 flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-md text-brand-100 group-hover:text-brand-500">
                                    <Columns size={24} />
                                </div>
                                <span className="uppercase tracking-widest text-[10px]">Tambah Bagian Baru</span>
                            </button>
                            : <div className="bg-white dark:bg-dark-surface p-5 rounded-2xl shadow-2xl border border-brand-100 animate-slide-up">
                                <h4 className="text-xs font-extrabold uppercase text-brand-600 mb-4 tracking-wider">Bagian Baru</h4>
                                <form onSubmit={handleAddColumn} className="space-y-4">
                                    <input autoFocus placeholder="Nama bagian..." className="w-full text-sm px-3 py-2 rounded-lg border-gray-200 focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:text-white" value={colName} onChange={e => setColName(e.target.value)} />
                                    <div className="flex gap-2">
                                        <div className="w-2/3">
                                            <MultiSelectUser
                                                users={employees}
                                                selectedIds={colAssignee}
                                                onChange={setColAssignee}
                                                label="PIC Default"
                                            />
                                        </div>
                                        <div className="w-1/3">
                                            {/* Days input removed per user request */}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 justify-end pt-2 border-t border-gray-50">
                                        <button type="button" onClick={() => setIsAddingColumn(false)} className="text-gray-500 py-1.5 px-3 text-xs hover:bg-gray-50 rounded-lg">Batal</button>
                                        <button type="submit" className="bg-brand-600 text-white py-1.5 px-4 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md hover:bg-brand-700"><Save size={14} /> Simpan</button>
                                    </div>
                                </form>
                            </div>}
                    </div>
                </div>
            </DragDropContext >
        </div >
    );
}
