import { NextResponse } from 'next/server';
import axios from 'axios';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const resolvedParams = await params;
    const id = resolvedParams.id;

    if (!token) {
        return NextResponse.json({ message: 'No autenticado' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const response = await axios.put(`${API_URL}/users/${id}`, body, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return NextResponse.json(response.data);
    } catch (error: any) {
        return NextResponse.json(
            { message: error.response?.data?.message || 'Error updating user' },
            { status: error.response?.status || 500 }
        );
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const resolvedParams = await params;
    const id = resolvedParams.id;

    if (!token) {
        return NextResponse.json({ message: 'No autenticado' }, { status: 401 });
    }

    try {
        await axios.delete(`${API_URL}/users/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return NextResponse.json({ message: 'Usuario eliminado correctly' });
    } catch (error: any) {
        return NextResponse.json(
            { message: error.response?.data?.message || 'Error deleting user' },
            { status: error.response?.status || 500 }
        );
    }
}
