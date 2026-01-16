// Middleware disabled - public blog, no authentication required
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    return NextResponse.next()
}

export const config = {
    matcher: [],
}
