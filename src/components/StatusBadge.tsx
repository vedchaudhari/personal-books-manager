import type { BookStatus } from '@/types';

export function StatusBadge({ status }: { status: BookStatus }) {
    const config = {
        want_to_read: {
            label: 'To Discover',
            classes: 'bg-amber-100/50 text-amber-900 border-amber-200/50',
            dot: 'bg-amber-600'
        },
        reading: {
            label: 'Immersed',
            classes: 'bg-emerald-100/50 text-emerald-900 border-emerald-200/50',
            dot: 'bg-emerald-600 animate-pulse'
        },
        completed: {
            label: 'Treasured',
            classes: 'bg-accent/10 text-accent border-accent/20',
            dot: 'bg-accent'
        },
    };

    const { label, classes, dot } = config[status];

    return (
        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${classes}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
            {label}
        </span>
    );
}
