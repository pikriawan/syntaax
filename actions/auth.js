"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function signInGoogle() {
    const response = await auth.api.signInSocial({
        body: {
            provider: "google",
            callbackURL: "/playgrounds"
        },
        asResponse: true
    });

    if (response.ok) {
        redirect(response.headers.get("location"));
    }
}

export async function signOut() {
    const response = await auth.api.signOut({
        headers: await headers(),
        body: {
            callbackURL: "/"
        },
        asResponse: true
    });

    if (response.ok) {
        redirect("/");
    }
}
