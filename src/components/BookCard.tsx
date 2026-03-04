'use client';
import type { IBook } from '@/types';
import { StatusBadge } from './StatusBadge';
import { motion } from 'framer-motion';
import { EditIcon, TrashIcon } from './Icons';

interface BookCardProps {
    book: IBook;
    onEdit: (book: IBook) => void;
    onDelete: (id: string) => void;
}

export function BookCard({ book, onEdit, onDelete }: BookCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-surface rounded-2xl border border-border p-5 sm:p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 ease-out group relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div>
                <div className="flex justify-between items-start mb-4">
                    <StatusBadge status={book.status} />
                    <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 translate-x-0 sm:translate-x-2 sm:group-hover:translate-x-0 transition-all duration-300">
                        <button
                            onClick={() => onEdit(book)}
                            className="p-2 text-text-muted hover:text-accent bg-bg/50 hover:bg-accent/10 rounded-xl transition-all cursor-pointer"
                            title="Edit book"
                        >
                            <EditIcon className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onDelete(book._id)}
                            className="p-2 text-text-muted hover:text-red-600 bg-bg/50 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                            title="Delete book"
                        >
                            <TrashIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-text-primary leading-[1.3] mb-2 line-clamp-2 italic">
                    {book.title}
                </h3>
                <p className="font-sans text-sm font-medium text-text-muted mb-6 flex items-center gap-2">
                    <span className="w-4 h-px bg-border"></span>
                    by <span className="text-text-primary italic">{book.author}</span>
                </p>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-border/50">
                {book.tags.map((tag) => (
                    <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-accent/5 text-accent border border-accent/10 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors duration-300"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
