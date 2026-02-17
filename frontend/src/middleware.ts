import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const isLoginPage = request.nextUrl.pathname === '/admin/login';
    const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

    // If accessing admin route (except login) and no token, redirect to login
    if (isAdminRoute && !isLoginPage && !token) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // If accessing login page and token exists, redirect to dashboard
    if (isLoginPage && token) {
        return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
