'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { IBook, BookFilters, BookStatus } from '@/types';

import { useAuthContext } from '@/context/AuthContext';

interface BooksContextType {
    books: IBook[];
    allBooks: IBook[];
    loading: boolean;
    filters: BookFilters;
    setFilters: React.Dispatch<React.SetStateAction<BookFilters>>;
    addBook: (payload: any) => Promise<void>;
    updateBook: (id: string, payload: any) => Promise<void>;
    deleteBook: (id: string) => Promise<void>;
    refreshBooks: () => Promise<void>;
}

const BooksContext = createContext<BooksContextType | undefined>(undefined);

export function BooksProvider({ children }: { children: React.ReactNode }) {
    const { user, loading: authLoading } = useAuthContext();
    const [allBooks, setAllBooks] = useState<IBook[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<BookFilters>({
        status: 'all',
        tag: '',
    });

    const fetchBooks = useCallback(async () => {
        if (!user) return;

        try {
            const res = await fetch('/api/books', {
                credentials: 'include',
            });
            if (!res.ok) throw new Error('Failed to fetch books');
            const data = await res.json();
            setAllBooks(data.books);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (!authLoading) {
            if (user) {
                fetchBooks();
            } else {
                setLoading(false);
                setAllBooks([]);
            }
        }
    }, [fetchBooks, user, authLoading]);

    const books = useMemo(() => {
        const statusFilter = filters.status;
        const searchFilter = (filters.tag || '').trim().toLowerCase();

        return allBooks.filter((book) => {
            if (statusFilter !== 'all' && book.status !== statusFilter) return false;

            if (searchFilter) {
                const titleMatch = book.title?.toLowerCase().includes(searchFilter);
                const authorMatch = book.author?.toLowerCase().includes(searchFilter);
                const tagsMatch = (book.tags ?? []).some((tag) =>
                    tag.toLowerCase().includes(searchFilter)
                );
                if (!titleMatch && !authorMatch && !tagsMatch) return false;
            }
            return true;
        });
    }, [allBooks, filters]);

    const addBook = async (payload: any) => {
        const res = await fetch('/api/books', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Failed to add book');
        }

        const { book } = await res.json();
        setAllBooks((prev) => [book, ...prev]);
        fetchBooks();
    };

    const updateBook = async (id: string, payload: any) => {
        const res = await fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Failed to update book');
        }

        const { book } = await res.json();
        setAllBooks((prev) => prev.map((b) => (b._id === id ? book : b)));
        fetchBooks();
    };

    const deleteBook = async (id: string) => {
        setAllBooks((prev) => prev.filter((b) => b._id !== id));
        const res = await fetch(`/api/books/${id}`, {
            method: 'DELETE',
            credentials: 'include',
        });
        if (!res.ok) fetchBooks();
    };

    return (
        <BooksContext.Provider value={{
            books,
            allBooks,
            loading,
            filters,
            setFilters,
            addBook,
            updateBook,
            deleteBook,
            refreshBooks: fetchBooks
        }}>
            {children}
        </BooksContext.Provider>
    );
}

export function useBooksContext() {
    const context = useContext(BooksContext);
    if (context === undefined) {
        throw new Error('useBooksContext must be used within a BooksProvider');
    }
    return context;
}
