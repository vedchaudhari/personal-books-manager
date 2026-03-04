import { SignJWT, jwtVerify } from 'jose';
import type { JwtPayload } from '@/types';

const secretStr = process.env.JWT_SECRET!;
if (!secretStr) {
    throw new Error('Please define the JWT_SECRET environment variable');
}
const JWT_SECRET = new TextEncoder().encode(secretStr);
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '7d';

export async function signToken(payload: { userId: string }): Promise<string> {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime(JWT_EXPIRES_IN)
        .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JwtPayload> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as unknown as JwtPayload;
    } catch (error) {
        throw error;
    }
}

