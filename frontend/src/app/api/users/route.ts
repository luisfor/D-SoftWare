import { NextResponse } from 'next/server';
import axios from 'axios';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function GET(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        return NextResponse.json({ message: 'No autenticado' }, { status: 401 });
    }

    try {
        const response = await axios.get(`${API_URL}/users`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return NextResponse.json(response.data);
    } catch (error: any) {
        return NextResponse.json(
            { message: error.response?.data?.message || 'Error fetching users' },
            { status: error.response?.status || 500 }
        );
    }
}

export async function POST(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        return NextResponse.json({ message: 'No autenticado' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const response = await axios.post(`${API_URL}/users`, body, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return NextResponse.json(response.data, { status: 201 });
    } catch (error: any) {
        return NextResponse.json(
            { message: error.response?.data?.message || 'Error creating user' },
            { status: error.response?.status || 500 }
        );
    }
}
