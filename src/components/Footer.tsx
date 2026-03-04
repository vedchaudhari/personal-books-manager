'use client';

import Link from 'next/link';
import Image from 'next/image';
import { LinkedInIcon, GitHubIcon, LeetCodeIcon } from './Icons';

export function Footer() {
    return (
        <footer className="relative pt-24 pb-12 px-6 overflow-hidden bg-bg">
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-border to-transparent"></div>

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 md:gap-12 mb-16">
                    <div className="col-span-2 space-y-6">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative w-8 h-8 group-hover:rotate-12 transition-transform duration-300">
                                <Image
                                    src="/logo-icon.png"
                                    alt="BookShelf Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-serif text-2xl font-black text-text-primary tracking-tighter group-hover:text-accent transition-colors">BookShelf</span>
                        </Link>
                        <p className="text-text-muted max-w-xs font-medium leading-relaxed">
                            A curated sanctuary for your personal library. Designed with love for the bibliophiles who cherish every page.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.linkedin.com/in/ved-chaudhari"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
                            >
                                <span className="sr-only">LinkedIn</span>
                                <LinkedInIcon className="w-5 h-5" />
                            </a>
                            <a
                                href="https://github.com/vedchaudhari"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
                            >
                                <span className="sr-only">GitHub</span>
                                <GitHubIcon className="w-5 h-5" />
                            </a>
                            <a
                                href="https://leetcode.com/u/codybuddy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
                            >
                                <span className="sr-only">LeetCode</span>
                                <LeetCodeIcon className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-black text-text-primary uppercase tracking-widest mb-6">Library</h4>
                        <ul className="space-y-4">
                            {['Personal Shelf', 'Reading Lists', 'Discovery', 'Archives'].map((link) => (
                                <li key={link}>
                                    <Link href="/dashboard" className="text-text-muted hover:text-accent font-medium transition-colors text-[15px]">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-black text-text-primary uppercase tracking-widest mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li>
                                <a href="https://vedchaudhari.vercel.app" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent font-medium transition-colors text-[15px]">
                                    About the Creator
                                </a>
                            </li>
                            <li>
                                <a href="https://vedchaudhari.vercel.app/#contact" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent font-medium transition-colors text-[15px]">
                                    Contact Me
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-text-muted font-medium italic">Handcrafted with precision</span>
                        <div className="w-1 h-1 rounded-full bg-accent opacity-30"></div>
                        <span className="text-sm text-text-primary font-black uppercase tracking-tighter">Ved Chaudhari</span>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-1">
                        <p className="text-sm text-text-muted font-medium">
                            © {new Date().getFullYear()} BookShelf. All rights reserved.
                        </p>
                        <p className="text-[10px] text-text-muted/60 uppercase tracking-[0.2em] font-bold">
                            For the love of literature
                        </p>
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
        </footer>
    );
}
