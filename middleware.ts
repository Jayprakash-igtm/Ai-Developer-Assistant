// import { NextRequest, NextResponse } from "next/server";

// export function middleware(req: NextRequest) {
//   const token = req.cookies.get("token")?.value;

//   const { pathname } = req.nextUrl;

//   // 🔹 Public routes
//   const isPublicRoute =
//     pathname === "/login" || pathname === "/signup" || pathname === "/extension-login"; ;

//   // 🔹 If no token and trying to access protected route
//   if (!token && !isPublicRoute) {
//     return NextResponse.redirect(new URL("/login", req.url));
//   }

//   // 🔹 If token exists
//  if (token && isPublicRoute && pathname !== "/extension-login") {
//   return NextResponse.redirect(new URL("/dashboard", req.url));
// }
//       return NextResponse.next();
//     }

// export const config = {
//   matcher: ["/dashboard/:path*", "/login", "/signup", "/extension-login"],
// };

import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const { pathname } = req.nextUrl;

  const isPublicRoute =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/extension-login";

  // ❌ No token → redirect to login
  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // ❌ Logged in → block login/signup ONLY (not extension-login)
  if (token && isPublicRoute && pathname !== "/extension-login") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/signup",
    "/extension-login", // ✅ FIXED
  ],
};