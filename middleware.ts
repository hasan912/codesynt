import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Remove or restrict overly permissive CORS headers
  const origin = request.headers.get('origin')
  
  // Only allow same-origin by default
  // If you need CORS for specific domains, add them here
  if (origin === process.env.NEXT_PUBLIC_SITE_URL || !origin) {
    response.headers.set('Access-Control-Allow-Origin', origin || '*')
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type')
  }

  return response
}

export const config = {
  matcher: '/:path*',
}
