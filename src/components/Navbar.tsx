'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronDownIcon, HomeIcon, LogoutIcon } from './Icons';

export function Navbar() {
    const { user, loading, logout } = useAuth();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full glass border-b border-border/50">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
                <Link href="/" className="group flex items-center gap-2 sm:gap-3">
                    <div className="relative w-7 h-7 sm:w-10 sm:h-10 group-hover:rotate-12 transition-transform duration-300">
                        <Image
                            src="/logo-icon.png"
                            alt="BookShelf Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="font-serif text-lg sm:text-2xl font-black text-text-primary tracking-tighter group-hover:text-accent transition-colors">BookShelf</span>
                </Link>

                <div className="flex items-center gap-6">
                    {loading ? (
                        <div className="h-10 w-10 rounded-full bg-border/50 animate-pulse"></div>
                    ) : user ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center gap-3 p-1.5 rounded-2xl hover:bg-bg transition-all duration-300 cursor-pointer border border-transparent hover:border-border group/btn"
                            >
                                <div className="hidden sm:flex flex-col items-end pr-2">
                                    <span className="text-sm font-black text-text-primary leading-tight tracking-tight">{user.name}</span>
                                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest opacity-80">Bibliophile</span>
                                </div>
                                <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-md transition-all group-hover/btn:scale-110 group-hover/btn:rotate-6 border-2 border-accent/20">
                                    <Image
                                        src="/profile-bg.png"
                                        alt="Profile"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center text-white text-sm font-black drop-shadow-md">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <ChevronDownIcon className={`w-4 h-4 text-text-muted mr-1 hidden sm:block transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu */}
                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                                        className="absolute right-0 mt-3 w-72 bg-surface border border-border rounded-4xl shadow-2xl z-50 overflow-hidden transform origin-top-right"
                                    >
                                        <div className="p-6 border-b border-border bg-accent-soft flex items-center gap-4">
                                            <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-sm border-2 border-accent/20 shrink-0">
                                                <Image
                                                    src="/profile-bg.png"
                                                    alt="Profile"
                                                    fill
                                                    className="object-cover"
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center text-accent text-xl font-black">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-black text-text-primary truncate leading-none mb-1">{user.name}</p>
                                                <p className="text-xs font-medium text-text-muted truncate tracking-tight">{user.email}</p>
                                            </div>
                                        </div>

                                        <div className="p-3">
                                            <Link
                                                href="/dashboard"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center gap-4 w-full px-4 py-3 text-sm font-bold text-text-primary hover:bg-bg rounded-2xl transition-all group/item cursor-pointer"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover/item:bg-accent group-hover/item:text-white transition-colors">
                                                    <HomeIcon className="w-5 h-5" />
                                                </div>
                                                Personal Shelf
                                            </Link>

                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setIsDropdownOpen(false);
                                                }}
                                                className="flex items-center gap-4 w-full px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-2xl transition-all group/item cursor-pointer text-left mt-1"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600 group-hover/item:bg-red-600 group-hover/item:text-white transition-colors">
                                                    <LogoutIcon className="w-5 h-5" />
                                                </div>
                                                Leave Library
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1 sm:gap-2">
                            <Link href="/login" className="px-3 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-text-primary hover:text-accent transition-colors cursor-pointer tracking-tight whitespace-nowrap">
                                Log In
                            </Link>
                            <Link
                                href="/signup"
                                className="px-4 sm:px-6 py-2 sm:py-2.5 bg-accent text-white rounded-xl sm:rounded-2xl font-bold hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 cursor-pointer text-xs sm:text-sm whitespace-nowrap"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
