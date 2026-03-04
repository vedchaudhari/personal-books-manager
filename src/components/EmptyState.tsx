import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlusIcon } from './Icons';

export function EmptyState({ onAdd, isFiltered }: { onAdd: () => void; isFiltered?: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-10 sm:py-16 px-6 sm:px-8 text-center bg-surface border-2 border-border border-dashed rounded-4xl sm:rounded-[2.5rem] relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full -ml-16 -mb-16 blur-3xl"></div>

            <div className="relative w-48 h-48 sm:w-64 sm:h-64 mb-6 sm:mb-8 group">
                <div className="absolute inset-0 bg-accent/10 rounded-full blur-xl sm:blur-2xl group-hover:bg-accent/20 transition-colors duration-500"></div>
                <Image
                    src="/empty-shelf.png"
                    alt="Empty Shelf"
                    fill
                    className="object-contain relative z-10 animate-float"
                />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-3">
                {isFiltered ? "No pages found" : "Your shelf is empty"}
            </h3>
            <p className="text-base sm:text-lg text-text-muted max-w-sm mb-8 sm:mb-10 leading-relaxed font-sans font-medium">
                {isFiltered
                    ? "We couldn't find any books matching your current filters. Try broadening your search or switching statuses."
                    : "Every great library starts with a single book. Add your first treasure and start your journey."}
            </p>
            <button
                onClick={onAdd}
                className="px-8 py-3.5 bg-accent text-white rounded-2xl hover:bg-accent-hover transition-all duration-300 font-bold shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 flex items-center gap-3 cursor-pointer"
            >
                <PlusIcon className="w-5 h-5" />
                {isFiltered ? "Explore New Books" : "Add Your First Book"}
            </button>
        </motion.div>
    );
}
