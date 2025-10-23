import { NextResponse } from 'next/server';

export function middleware(request) {
    const token = request.cookies.get('token')?.value;

    const { pathname } = request.nextUrl;

    // const protectedPaths = [
    //     '/',
    //     '/master/mesin',
    //     '/master/user',
    //     '/monitor/suhu'
    // ];

    const publicPaths = ['/auth/login', '/auth/register'];

    const isPublicPath = publicPaths.includes(pathname);

    // const isProtectedPath = protectedPaths.some((path) => pathname.startsWith(path));

    if (!token && !isPublicPath) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    if (token && isPublicPath) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\..*|favicon.ico).*)']
};
