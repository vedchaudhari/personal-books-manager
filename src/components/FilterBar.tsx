'use client';

import type { BookStatus } from '@/types';
import { SearchIcon } from './Icons';

interface FilterBarProps {
    search: string;
    onSearchChange: (value: string) => void;
    statusFilter: BookStatus | 'all';
    onStatusFilterChange: (value: BookStatus | 'all') => void;
}

export function FilterBar({
    search,
    onSearchChange,
    statusFilter,
    onStatusFilterChange
}: FilterBarProps) {
    return (
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12 bg-surface p-6 rounded-4xl border border-border shadow-sm">
            <div className="relative w-full md:max-w-md group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-text-muted/50 group-focus-within:text-accent transition-colors" />
                </div>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search titles, authors, or tags..."
                    className="w-full pl-12 pr-4 py-3 sm:py-4 bg-bg border-2 border-transparent focus:border-accent/40 focus:bg-white rounded-2xl outline-none transition-all font-sans font-medium text-text-primary shadow-inner-sm placeholder:text-text-muted/40"
                />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                {(['all', 'want_to_read', 'reading', 'completed'] as (BookStatus | 'all')[]).map((status) => (
                    <button
                        key={status}
                        onClick={() => onStatusFilterChange(status)}
                        className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.15em] transition-all border cursor-pointer ${statusFilter === status
                            ? 'bg-accent border-accent text-white shadow-lg shadow-accent/20'
                            : 'bg-white border-border text-text-muted hover:border-accent/50'
                            }`}
                    >
                        {status.replace(/_/g, ' ')}
                    </button>
                ))}
            </div>
        </div>
    );
}
