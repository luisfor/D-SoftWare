import { NextResponse } from 'next/server';
import axios from 'axios';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function GET(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        return NextResponse.json({ user: null }, { status: 401 });
    }

    try {
        // Validate token with backend /auth/me or /users/me
        // Backend expects 'Authorization: Bearer <token>'
        const response = await axios.get(`${API_URL}/users/me`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        return NextResponse.json({ user: response.data }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ user: null }, { status: 401 });
    }
}
