import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: NextRequest) {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ user: null }, { status: 401 });

    try {
        const { userId } = await verifyToken(token);
        await connectDB();
        const user = await User.findById(userId).select('-password').lean();
        if (!user) return NextResponse.json({ user: null }, { status: 401 });

        return NextResponse.json({
            user: { id: user._id.toString(), name: user.name, email: user.email },
        });
    } catch {
        return NextResponse.json({ user: null }, { status: 401 });
    }
}
