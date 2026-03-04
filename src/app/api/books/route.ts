import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { verifyToken } from '@/lib/jwt';
import Book from '@/models/Book';
import type { BookStatus } from '@/types';

async function getUserId(req: NextRequest): Promise<string | null> {
    const token = req.cookies.get('token')?.value;
    if (!token) return null;
    try {
        const payload = await verifyToken(token);
        return payload.userId;
    } catch {
        return null;
    }
}

// GET /api/books?status=reading&tag=fiction
export async function GET(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const status = searchParams.get('status') as BookStatus | 'all' | null;
        const tag = searchParams.get('tag');

        const query: Record<string, any> = { userId };

        if (status && status !== 'all') {
            query.status = status;
        }
        if (tag && tag.trim()) {
            query.tags = { $in: [tag.trim()] };
        }

        const books = await Book.find(query).sort({ createdAt: -1 }).lean();

        return NextResponse.json({ books }, { status: 200 });
    } catch (error) {
        console.error('[GET BOOKS ERROR]', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

// POST /api/books
export async function POST(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { title, author, tags, status } = await req.json();

        if (!title || !author) {
            return NextResponse.json({ message: 'Title and author are required' }, { status: 400 });
        }

        await connectDB();

        const book = await Book.create({
            userId,
            title: title.trim(),
            author: author.trim(),
            tags: Array.isArray(tags) ? tags.map((t: string) => t.trim()).filter(Boolean) : [],
            status: status ?? 'want_to_read',
        });

        return NextResponse.json({ book }, { status: 201 });
    } catch (error) {
        console.error('[POST BOOK ERROR]', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
