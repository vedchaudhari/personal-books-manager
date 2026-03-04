'use client';

import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
    UnderlineShape,
    BookIcon,
    InsightsIcon,
    ClockIcon
} from '@/components/Icons';
import { Footer } from '@/components/Footer';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
    initial: {},
    whileInView: {
        transition: {
            staggerChildren: 0.2
        }
    },
    viewport: { once: true }
};

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-bg overflow-x-hidden pt-16 sm:pt-20">
            <Navbar />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-5 sm:px-10 grid lg:grid-cols-2 gap-12 items-center py-8 sm:py-16 lg:py-24">
                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={{ once: true }}
                        className="flex flex-col gap-8 text-center lg:text-left"
                    >
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest w-fit mx-auto lg:mx-0">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            New: Collective Reading Track
                        </motion.div>

                        <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl md:text-7xl font-bold text-text-primary tracking-tight leading-[1.1]">
                            Every book is <br />
                            <span className="text-accent italic font-medium serif relative inline-block">
                                a new world
                                <UnderlineShape className="absolute -bottom-1 left-0 w-full translate-y-1" />
                            </span> <br />
                            <span className="block mt-2">waiting for you.</span>
                        </motion.h1>

                        <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-text-muted max-w-xl leading-relaxed mx-auto lg:mx-0 font-medium font-sans">
                            Your library is a reflection of who you are. Organize your reading, track your progress, and rediscover treasures in a space designed for focus.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start pt-4">
                            <Link
                                href="/signup"
                                className="w-full sm:w-auto px-8 py-4 bg-accent text-white rounded-2xl font-bold shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-1 transition-all duration-300 text-lg text-center cursor-pointer"
                            >
                                Build Your Shelf
                            </Link>
                            <Link
                                href="/login"
                                className="w-full sm:w-auto px-8 py-4 bg-surface text-text-primary rounded-2xl font-bold border border-border hover:bg-bg transition-all duration-300 text-lg text-center cursor-pointer"
                            >
                                Continue Reading
                            </Link>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="flex items-center gap-4 pt-4 justify-center lg:justify-start grayscale opacity-60">
                            <div className="flex -space-x-3">
                                <Image src="/bibliophile_avatar_1.png" alt="Bibliophile 1" width={40} height={40} className="rounded-full border-2 border-bg" />
                                <Image src="/bibliophile_avatar_2.png" alt="Bibliophile 2" width={40} height={40} className="rounded-full border-2 border-bg" />
                                <Image src="/bibliophile_avatar_3.png" alt="Bibliophile 3" width={40} height={40} className="rounded-full border-2 border-bg" />
                                <Image src="/bibliophile_avatar_4.png" alt="Bibliophile 4" width={40} height={40} className="rounded-full border-2 border-bg" />
                                <Image src="/bibliophile_avatar_5.png" alt="Bibliophile 5" width={40} height={40} className="rounded-full border-2 border-bg" />
                            </div>
                            <p className="text-sm font-medium text-text-muted">Trusted by 2,000+ bibliophiles</p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="relative w-full aspect-4/3 sm:aspect-square lg:aspect-auto lg:h-[600px] group"
                    >
                        <div className="absolute inset-0 bg-accent/5 rounded-[3rem] rotate-3 scale-105 group-hover:rotate-1 transition-transform duration-700"></div>
                        <div className="absolute inset-0 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-border">
                            <Image
                                src="/hero-library.png"
                                alt="Beautiful Reading Space"
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                priority
                            />
                        </div>
                    </motion.div>
                </section>

                {/* Features Section */}
                <section className="py-24 bg-surface/30">
                    <div className="max-w-7xl mx-auto px-6 lg:px-12">
                        <motion.div
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="whileInView"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid md:grid-cols-3 gap-12"
                        >
                            <motion.div variants={fadeInUp} className="flex flex-col gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-2">
                                    <BookIcon className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-serif font-black text-text-primary italic">Curate Your Library</h3>
                                <p className="text-text-muted font-sans font-medium leading-relaxed">Organize your collection with custom tags, reading statuses, and beautiful cover previews. Your library, your rules.</p>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="flex flex-col gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-2">
                                    <InsightsIcon className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-serif font-black text-text-primary italic">Reading Insights</h3>
                                <p className="text-text-muted font-sans font-medium leading-relaxed">Visualize your reading journey with beautiful stats. See your progress and set goals for your next literary discovery.</p>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="flex flex-col gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-2">
                                    <ClockIcon className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-serif font-black text-text-primary italic">Timeless Design</h3>
                                <p className="text-text-muted font-sans font-medium leading-relaxed">A minimal, warm, and responsive space inspired by classic libraries. Designed for focus and immersion in your books.</p>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
