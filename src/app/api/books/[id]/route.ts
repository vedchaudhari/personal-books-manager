import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { verifyToken } from '@/lib/jwt';
import Book from '@/models/Book';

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

// PUT /api/books/:id
export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const userId = await getUserId(req);
    if (!userId) {

        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const { title, author, tags, status } = await req.json();

        await connectDB();

        const book = await Book.findById(id);
        if (!book) {
            return NextResponse.json({ message: 'Book not found' }, { status: 404 });
        }

        if (book.userId.toString() !== userId) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        if (title !== undefined) book.title = title.trim();
        if (author !== undefined) book.author = author.trim();
        if (tags !== undefined) {
            book.tags = Array.isArray(tags) ? tags.map((t: string) => t.trim()).filter(Boolean) : [];
        }
        if (status !== undefined) book.status = status;

        await book.save();

        return NextResponse.json({ book }, { status: 200 });
    } catch (error) {
        console.error('[PUT BOOK ERROR]', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

// DELETE /api/books/:id
export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const userId = await getUserId(req);
    if (!userId) {

        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;

        await connectDB();

        const book = await Book.findById(id);
        if (!book) {
            return NextResponse.json({ message: 'Book not found' }, { status: 404 });
        }

        if (book.userId.toString() !== userId) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        await book.deleteOne();

        return NextResponse.json({ message: 'Book deleted successfully' }, { status: 200 });
    } catch (error) {
        console.error('[DELETE BOOK ERROR]', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
