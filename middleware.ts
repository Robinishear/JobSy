import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Check if the user is logged in by retrieving the cookie from the browser
  const isAuthenticated = request.cookies.get('isAdminAuthenticated')?.value;
  
  // Get the current path the user is trying to access
  const { pathname } = request.nextUrl;

  // 2. Check if the current route is the login page
  const isLoginPage = pathname === '/login';

  // 3. Core Security Logic:
  // If the user is NOT authenticated and trying to access any page other than login
  if (!isAuthenticated && !isLoginPage) {
    // Forcefully redirect them to the login page
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 4. Redirect Logic for Authenticated Users:
  // If the user is already authenticated but tries to go to the login page again
  if (isAuthenticated && isLoginPage) {
    // Redirect them back to the dashboard or home page
    return NextResponse.redirect(new URL('/', request.url)); 
  }

  // If all conditions are met, allow the request to proceed to the destination page
  return NextResponse.next();
}

/**
 * 5. Matcher Configuration:
 * Defines which routes the middleware should apply to.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (Next.js static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - login (The login page itself must be excluded from redirection loops)
     * * Any other route (e.g., /PassengersDetails, /AllWebsites) will now require authentication.
     */
    '/((?!api|_next/static|_next/image|favicon.ico|login).*)',
  ],
};