import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ req, token }) => {
            // Protect /admin routes
            if (req.nextUrl.pathname.startsWith("/admin")) {
                return token?.role === "admin";
            }
            // Protect /dashboard routes (any logged in user)
            if (req.nextUrl.pathname.startsWith("/dashboard")) {
                return !!token;
            }
            return true;
        },
    },
});

export const config = { matcher: ["/admin/:path*", "/dashboard/:path*"] };
