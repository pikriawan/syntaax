import { headers } from "next/headers";
import { auth } from "./lib/auth";

export async function proxy(req) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        return Response.redirect(new URL("/signin", req.nextUrl.origin));
    }
}

export const config = {
    matcher: ["/", "/playgrounds"]
};
