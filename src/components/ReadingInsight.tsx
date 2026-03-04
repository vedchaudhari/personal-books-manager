import type { IBook } from '@/types';

export function ReadingInsight({ books }: { books: IBook[] }) {
    const readingCount = books.filter((b) => b.status === 'reading').length;

    let insight = "Your library is waiting for its first page turn.";

    if (books.length > 0) {
        if (readingCount === 0) {
            insight = "You aren't reading anything currently. Time to start a new adventure!";
        } else if (readingCount === 1) {
            insight = "You're currently focused on 1 book. Enjoy the journey.";
        } else if (readingCount > 1 && readingCount <= 3) {
            insight = `You're balancing ${readingCount} books at once. Nice momentum!`;
        } else {
            insight = `Wow, ${readingCount} books simultaneously? You're a voracious reader.`;
        }
    }

    return (
        <p className="text-sm sm:text-base text-text-muted mt-2 mb-8 animate-in fade-in duration-700 font-medium italic">
            {insight}
        </p>
    );
}
