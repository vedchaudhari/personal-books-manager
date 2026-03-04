import type { Metadata } from 'next';
import { Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-serif',
    display: 'swap',
    weight: ['400', '500', '600', '700', '800'],
});

const outfit = Outfit({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
    weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
    title: 'BookShelf — Personal Book Manager',
    description: 'Track your reading journey. Manage your personal book collection with ease.',
    icons: {
        icon: '/logo-icon.png',
        apple: '/logo-icon.png',
    },
};

import { AuthProvider } from '@/context/AuthContext';
import { BooksProvider } from '@/context/BooksContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${playfair.variable} ${outfit.variable} scroll-smooth`}>
            <body className="bg-bg text-text-primary font-sans antialiased min-h-screen selection:bg-accent/20">
                <AuthProvider>
                    <BooksProvider>
                        {children}
                    </BooksProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
