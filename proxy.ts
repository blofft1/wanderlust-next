// proxy.ts  (project root — Next.js 16's renamed "middleware")
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Runs on the server BEFORE the route renders. If there's no session cookie,
// redirect to /login. This is server-side route protection.
export function proxy(request: NextRequest) {
  const session = request.cookies.get("wanderlust_session")?.value;
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

// Only run this on /dashboard (and anything under it).
export const config = {
  matcher: ["/dashboard/:path*"],
};
