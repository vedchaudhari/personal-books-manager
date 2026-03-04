import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

const PROTECTED_PAGES = ['/dashboard'];
const PROTECTED_API = ['/api/books'];

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const isProtectedPage = PROTECTED_PAGES.some((p) => pathname.startsWith(p));
    const isProtectedApi = PROTECTED_API.some((p) => pathname.startsWith(p));
    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');

    if (!isProtectedPage && !isProtectedApi && !isAuthPage) {
        return NextResponse.next();
    }

    const token = req.cookies.get('token')?.value;

    if (!token) {
        if (isProtectedApi) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }
        if (isProtectedPage) {
            const loginUrl = new URL('/login', req.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }
        return NextResponse.next();
    }

    try {
        await verifyToken(token);

        if (isAuthPage) {
            return NextResponse.redirect(new URL('/dashboard', req.url));
        }

        return NextResponse.next();
    } catch {
        if (isProtectedApi) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }
        if (isProtectedPage) {
            const loginUrl = new URL('/login', req.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }

        return NextResponse.next();
    }
}


export const config = {
    matcher: ['/dashboard/:path*', '/api/books/:path*', '/login', '/signup'],
};
