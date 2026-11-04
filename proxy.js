import { headers } from "next/headers";
import { auth } from "./lib/auth";

const publicRoutes = [
    "/",
    "/landing",
    "/signin",
    /^\/playground\/[^/]+\/files\/[^/]+$/
];

export async function proxy(req) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    const isPublicRoute = publicRoutes.some((route) => {
        if (typeof route === "string") {
            return route === req.nextUrl.pathname;
        }

        return route.test(req.nextUrl.pathname);
    });

    if (!session && !isPublicRoute) {
        return Response.redirect(new URL("/signin", req.nextUrl.origin));
    }
}

export const config = {
    matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)"
};
