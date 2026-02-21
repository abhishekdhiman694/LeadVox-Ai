import { NextRequest, NextResponse } from "next/server";

const PROTECTED_ROUTES = [
    "/super-admin",
    "/admin",
    "/company",
    "/employee",
    "/teams",
];

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const isProtected = PROTECTED_ROUTES.some((route) =>
        pathname.startsWith(route)
    );

    // ✅ No protection needed
    if (!isProtected) {
        return NextResponse.next();
    }

    /**
     * 🔐 BACKEND MODE (future)
     * If HttpOnly cookie exists → allow
     */
    const accessToken = req.cookies.get("access_token");
    if (accessToken) {
        return NextResponse.next();
    }

    /**
     * 🚧 DEV MODE (dummy login)
     * Backend not connected → let frontend AuthContext decide
     */
    if (process.env.NEXT_PUBLIC_ENABLE_FALLBACK_LOGIN === "true") {
        return NextResponse.next();
    }

    // ❌ Otherwise block
    return NextResponse.redirect(new URL("/auth/login", req.url));
}

export const config = {
    matcher: [
        "/super-admin/:path*",
        "/admin/:path*",
        "/company/:path*",
        "/employee/:path*",
        "/teams/:path*",
    ],
};
