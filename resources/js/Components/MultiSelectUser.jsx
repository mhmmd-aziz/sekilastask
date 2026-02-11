import React, { useState, useRef, useEffect } from 'react';
import { User, Check, X, ChevronDown } from 'lucide-react';

export default function MultiSelectUser({ users = [], selectedIds = [], onChange, label = "Assignees" }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleSelection = (userId) => {
        if (selectedIds.includes(userId)) {
            onChange(selectedIds.filter(id => id !== userId));
        } else {
            onChange([...selectedIds, userId]);
        }
    };

    const selectedUsers = users.filter(u => selectedIds.includes(u.id));

    return (
        <div className="relative w-full" ref={dropdownRef}>
            <label className="text-[10px] text-gray-400 block mb-1">{label}</label>

            {/* Trigger Box */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`min-h-[40px] border rounded-lg p-1.5 flex flex-wrap gap-1 items-center bg-white dark:bg-gray-700 dark:border-gray-600 cursor-pointer hover:border-brand-300 transition ${isOpen ? 'ring-2 ring-brand-100 border-brand-400' : 'border-gray-200'}`}
            >
                {selectedUsers.length > 0 ? (
                    selectedUsers.map(user => (
                        <div key={user.id} className="flex items-center gap-1 bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full border border-brand-100 dark:bg-brand-900/30 dark:border-brand-800 dark:text-brand-200">
                            <div className="w-4 h-4 rounded-full bg-brand-200 text-brand-700 flex items-center justify-center text-[8px] font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <span className="text-[10px] font-medium max-w-[80px] truncate">{user.name}</span>
                            <div
                                onClick={(e) => { e.stopPropagation(); toggleSelection(user.id); }}
                                className="hover:bg-brand-200 rounded-full p-0.5 cursor-pointer"
                            >
                                <X size={10} />
                            </div>
                        </div>
                    ))
                ) : (
                    <span className="text-gray-400 text-xs px-2">Pilih karyawan...</span>
                )}
                <ChevronDown size={14} className="ml-auto text-gray-400" />
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-xl max-h-48 overflow-y-auto animate-fade-in-down">
                    {users.map(user => {
                        const isSelected = selectedIds.includes(user.id);
                        return (
                            <div
                                key={user.id}
                                onClick={() => toggleSelection(user.id)}
                                className={`flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition ${isSelected ? 'bg-brand-50 dark:bg-brand-900/10' : ''}`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${isSelected ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-300'}`}>
                                    {user.name.charAt(0)}
                                </div>
                                <span className={`text-xs flex-1 ${isSelected ? 'font-semibold text-brand-700 dark:text-brand-300' : 'text-gray-700 dark:text-gray-200'}`}>
                                    {user.name}
                                </span>
                                {isSelected && <Check size={14} className="text-brand-600" />}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
