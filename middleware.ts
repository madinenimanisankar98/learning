import { NextResponse, type NextRequest } from "next/server";

// Phase 1 placeholder: refreshes Supabase auth cookies and protects
// dashboard routes once login pages are added in the auth step.
export async function middleware(request: NextRequest) {
  return NextResponse.next({ request });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
