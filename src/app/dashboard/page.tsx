'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '@/hooks/useAuth';
import { useBooks } from '@/hooks/useBooks';

import { Navbar } from '@/components/Navbar';
import { DashboardStats } from '@/components/DashboardStats';
import { ReadingInsight } from '@/components/ReadingInsight';
import { FilterBar } from '@/components/FilterBar';
import { BookCard } from '@/components/BookCard';
import { EmptyState } from '@/components/EmptyState';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { AddBookModal } from '@/components/AddBookModal';
import { PlusIcon } from '@/components/Icons';
import { Footer } from '@/components/Footer';

import type { IBook } from '@/types';

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.05
        }
    }
};

export default function Dashboard() {
    const { user, loading: authLoading } = useAuth();

    const {
        books,
        allBooks,
        loading: booksLoading,
        filters,
        setFilters,
        addBook,
        updateBook,
        deleteBook,
    } = useBooks();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<IBook | null>(null);

    const handleOpenAdd = () => {
        setEditingBook(null);
        setIsAddModalOpen(true);
    };

    const handleOpenEdit = (book: IBook) => {
        setEditingBook(book);
        setIsAddModalOpen(true);
    };

    const handleCloseModal = () => {
        setEditingBook(null);
        setIsAddModalOpen(false);
    };

    if (authLoading || (booksLoading && allBooks.length === 0)) {
        return (
            <div className="min-h-screen bg-bg">
                <Navbar />

                <main className="max-w-6xl mx-auto px-6 py-12">
                    <div className="h-8 w-48 bg-border rounded animate-pulse mb-8" />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="h-24 bg-surface border border-border rounded-xl animate-pulse"
                            />
                        ))}
                    </div>

                    <LoadingSkeleton />
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg pt-16 sm:pt-20">
            <Navbar />

            <motion.main
                initial="initial"
                animate="animate"
                variants={staggerContainer}
                className="max-w-6xl mx-auto px-6 py-12"
            >
                {/* Header */}
                <motion.header variants={fadeInUp} className="mb-12">
                    <h1 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                        Hello, <span className="text-accent">{user?.name}</span>.
                    </h1>

                    <ReadingInsight books={allBooks} />
                </motion.header>

                {/* Stats */}
                <motion.div variants={fadeInUp}>
                    <DashboardStats books={allBooks} />
                </motion.div>

                {/* Collection Header */}
                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
                >
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-serif font-black text-text-primary tracking-tight">
                            Personal Shelf
                        </h2>
                        <p className="text-sm font-sans font-medium text-text-muted italic">"A room without books is like a body without a soul."</p>
                    </div>

                    <button
                        onClick={handleOpenAdd}
                        className="bg-accent text-white px-8 py-3 rounded-2xl hover:bg-accent-hover transition-all duration-300 shadow-lg shadow-accent/20 hover:shadow-xl shadow-accent/30 hover:-translate-y-0.5 flex items-center gap-3 font-bold cursor-pointer text-sm"
                    >
                        <PlusIcon className="w-5 h-5" />
                        Add Treasure
                    </button>
                </motion.div>

                <motion.div variants={fadeInUp}>
                    <FilterBar
                        search={filters.tag || ''}
                        onSearchChange={(val) => setFilters({ ...filters, tag: val })}
                        statusFilter={filters.status || 'all'}
                        onStatusFilterChange={(val) => setFilters({ ...filters, status: val })}
                    />
                </motion.div>

                {/* Book Grid */}
                <div className="mt-8 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {books.length === 0 ? (
                            <motion.div
                                key="empty-state"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <EmptyState
                                    onAdd={handleOpenAdd}
                                    isFiltered={filters.status !== 'all' || !!filters.tag}
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="book-grid"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                <AnimatePresence>
                                    {books.map((book) => (
                                        <motion.div
                                            key={book._id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{
                                                type: 'spring',
                                                stiffness: 260,
                                                damping: 25,
                                            }}
                                        >
                                            <BookCard
                                                book={book}
                                                onEdit={handleOpenEdit}
                                                onDelete={deleteBook}
                                            />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.main>

            {/* Add / Edit Modal */}
            <AddBookModal
                isOpen={isAddModalOpen}
                book={editingBook}
                onClose={handleCloseModal}
            />
            <Footer />
        </div>
    );
}