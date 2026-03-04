import type { IBook } from '@/types';

export function DashboardStats({ books }: { books: IBook[] }) {
    const total = books.length;
    const reading = books.filter((b) => b.status === 'reading').length;
    const completed = books.filter((b) => b.status === 'completed').length;
    const wantToRead = books.filter((b) => b.status === 'want_to_read').length;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <StatCard title="Total Library" value={total} delay="0ms" color="accent" />
            <StatCard title="Reading" value={reading} delay="50ms" color="accent" />
            <StatCard title="Completed" value={completed} delay="100ms" color="accent" />
            <StatCard title="Want to Read" value={wantToRead} delay="150ms" color="accent" />
        </div>
    );
}

function StatCard({ title, value, delay, color }: { title: string; value: number; delay: string; color: string }) {
    return (
        <div
            className="bg-surface p-4 sm:p-6 rounded-3xl sm:rounded-4xl border border-border flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 group cursor-default relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
            style={{ animationDelay: delay }}
        >
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <h4 className="text-2xl sm:text-3xl font-serif font-black text-accent">{value}</h4>
            <p className="text-[9px] sm:text-[10px] font-bold text-text-muted tracking-widest uppercase mt-2 text-center">{title}</p>
        </div>
    );
}
