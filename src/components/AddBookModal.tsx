'use client';

import { useState, useEffect } from 'react';
import { useBooks } from '@/hooks/useBooks';
import type { IBook, BookStatus } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, PlusIcon } from './Icons';

interface AddBookModalProps {
    isOpen: boolean;
    onClose: () => void;
    book?: IBook | null;
}

export function AddBookModal({ isOpen, onClose, book }: AddBookModalProps) {
    const { addBook, updateBook } = useBooks();
    const [title, setTitle] = useState(book?.title || '');
    const [author, setAuthor] = useState(book?.author || '');
    const [status, setStatus] = useState<BookStatus>(book?.status || 'want_to_read');
    const [tagInput, setTagInput] = useState('');
    const [tags, setTags] = useState<string[]>(book?.tags || []);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setTitle(book?.title || '');
            setAuthor(book?.author || '');
            setStatus(book?.status || 'want_to_read');
            setTags(book?.tags || []);
        }
    }, [isOpen, book]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !author.trim()) return;

        setIsSubmitting(true);
        try {
            // Auto-add pending tag if exists
            let finalTags = [...tags];
            if (tagInput.trim() && !finalTags.includes(tagInput.trim())) {
                finalTags.push(tagInput.trim());
            }

            const bookData = {
                title: title.trim(),
                author: author.trim(),
                status,
                tags: finalTags
            };

            if (book?._id) {
                await updateBook(book._id, bookData);
            } else {
                await addBook(bookData);
            }
            onClose();
        } catch (error: any) {
            console.error('[SUBMIT_BOOK_ERROR]', error);
            alert(error.message || 'Failed to save book. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const addTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-text-primary/40 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg bg-bg rounded-3xl sm:rounded-4xl shadow-2xl border border-border flex flex-col max-h-[90vh] overflow-hidden"
                    >
                        <div className="p-6 sm:p-10 overflow-y-auto custom-scrollbar">
                            <div className="flex justify-between items-start mb-10">
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-serif font-black text-text-primary mb-1">
                                        {book ? 'Refine Entry' : 'New Discovery'}
                                    </h2>
                                    <p className="text-xs sm:text-sm font-sans font-medium text-text-muted">Fill your shelf with original stories.</p>
                                </div>
                                <button onClick={onClose} className="text-text-muted hover:text-accent p-1.5 sm:p-2 hover:bg-accent/5 rounded-full transition-colors cursor-pointer">
                                    <XIcon className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Book Title</label>
                                        <input
                                            required
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            className="w-full p-4 rounded-2xl border-2 border-border bg-surface focus:border-accent focus:ring-0 transition-all font-serif italic text-lg shadow-sm placeholder:text-text-muted/30 outline-none"
                                            placeholder="The Great Gatsby..."
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Author</label>
                                        <input
                                            required
                                            value={author}
                                            onChange={(e) => setAuthor(e.target.value)}
                                            className="w-full p-4 rounded-2xl border-2 border-border bg-surface focus:border-accent focus:ring-0 transition-all font-sans font-medium text-text-primary shadow-sm placeholder:text-text-muted/30 outline-none"
                                            placeholder="F. Scott Fitzgerald"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Reading Status</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(['want_to_read', 'reading', 'completed'] as BookStatus[]).map((s) => (
                                            <button
                                                key={s}
                                                type="button"
                                                onClick={() => setStatus(s)}
                                                className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${status === s
                                                    ? 'bg-accent border-accent text-white shadow-md'
                                                    : 'bg-surface border-border text-text-muted hover:border-accent/50'
                                                    } cursor-pointer`}
                                            >
                                                {s.replace(/_/g, ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Tags (Genre, Mood, Year)</label>
                                    <div className="flex gap-2">
                                        <input
                                            value={tagInput}
                                            onChange={(e) => setTagInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                            className="flex-1 p-3 rounded-xl border-2 border-border bg-surface focus:border-accent focus:ring-0 transition-all text-sm font-medium outline-none placeholder:text-text-muted/40"
                                            placeholder="e.g. Fiction, 2024, Classic..."
                                            enterKeyHint="done"
                                        />
                                        <button
                                            type="button"
                                            onClick={addTag}
                                            className="px-5 py-3 bg-accent text-white rounded-xl hover:bg-accent-hover transition-all cursor-pointer font-bold text-xs flex items-center gap-2 shadow-sm active:scale-95 transition-transform"
                                        >
                                            <PlusIcon className="w-4 h-4" />
                                            Add
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-text-muted/70 italic ml-1 mb-3">
                                        Tip: Tap <span className="font-bold">Add</span> or use <span className="font-bold">Done/Enter</span> on your keyboard.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {tags.map((tag) => (
                                            <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface border-2 border-border rounded-lg text-xs font-bold text-text-primary group/tag">
                                                {tag}
                                                <button
                                                    type="button"
                                                    onClick={() => setTags(tags.filter(t => t !== tag))}
                                                    className="text-text-muted hover:text-red-600 transition-colors cursor-pointer"
                                                >
                                                    ×
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-6 border-t border-border mt-8">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="flex-1 py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl border-2 border-border text-text-primary font-bold hover:bg-surface transition-all cursor-pointer text-xs sm:text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-2 py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl bg-accent text-white font-bold hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 cursor-pointer disabled:opacity-50 text-xs sm:text-sm"
                                    >
                                        {isSubmitting ? 'Recording...' : book ? 'Update Treasure' : 'Add to Library'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
