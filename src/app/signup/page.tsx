'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeftIcon, EyeIcon, EyeOffIcon } from '@/components/Icons';

export default function SignupPage() {
    const { user, loading, signup } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (loading || user) {
        return (
            <div className="min-h-screen bg-bg flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
                    <p className="text-text-muted font-serif italic animate-pulse">
                        {user ? 'Preparing your sanctuary...' : 'Gathering resources...'}
                    </p>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            setIsSubmitting(false);
            return;
        }

        const err = await signup(name, email, password);
        if (err) {
            setError(err);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-bg relative">
            <Link href="/" className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2 text-text-muted hover:text-accent transition-all group cursor-pointer z-10">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-surface border border-border flex items-center justify-center group-hover:bg-accent/10 group-hover:border-accent/30 transition-all">
                    <ArrowLeftIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest hidden sm:block">Back</span>
            </Link>

            <div className="w-full max-w-md bg-surface p-6 sm:p-10 rounded-2xl shadow-sm border border-border mt-12 sm:mt-0">
                <div className="text-center mb-6 sm:mb-8">
                    <Link href="/" className="inline-block font-serif text-2xl sm:text-3xl font-bold text-accent mb-2 cursor-pointer">
                        BookShelf
                    </Link>
                    <h1 className="text-xl sm:text-2xl font-semibold text-text-primary">Create an account</h1>
                    <p className="text-sm text-text-muted mt-2">Start organizing your reading journey today.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                            {error}
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-text-primary" htmlFor="name">Name</label>
                        <input
                            id="name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 rounded-lg border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="Jane Doe"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-text-primary" htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 rounded-lg border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="jane@example.com"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-text-primary" htmlFor="password">Password</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-3 pr-12 rounded-lg border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                                placeholder="At least 6 characters"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                            >
                                {showPassword ? <EyeIcon className="w-5 h-5" /> : <EyeOffIcon className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4 shadow-sm cursor-pointer"
                    >
                        {isSubmitting ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-center text-text-muted mt-8 text-sm">
                    Already have an account?{' '}
                    <Link href="/login" className="text-accent font-medium hover:underline cursor-pointer">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
