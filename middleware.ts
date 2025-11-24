import { updateSession } from "@/lib/supabase/middleware"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  // Only apply middleware to protected routes
  const pathname = request.nextUrl.pathname

  // Public routes that don't need middleware
  const publicRoutes = ["/", "/auth", "/api"]
  const isPublic = publicRoutes.some((route) => pathname.startsWith(route))

  if (isPublic) {
    return undefined // Skip middleware for public routes
  }

  return await updateSession(request)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
