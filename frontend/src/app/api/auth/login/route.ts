import { NextResponse } from 'next/server';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Call Backend
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        const { token, user } = response.data;

        // Create response
        const nextResponse = NextResponse.json({ user, token }, { status: 200 });

        // Set HttpOnly Cookie
        nextResponse.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 7 days (matches backend)
            path: '/',
        });

        return nextResponse;
    } catch (error: any) {
        console.error('Login proxy error:', error.response?.data || error.message);
        return NextResponse.json(
            { message: error.response?.data?.message || 'Login failed' },
            { status: error.response?.status || 500 }
        );
    }
}
