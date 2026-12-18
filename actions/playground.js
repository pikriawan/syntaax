"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getUser } from "@/data/user";
import { PlaygroundFormSchema } from "@/lib/definitions";
import sql from "@/lib/sql";

const PlaygroundFormSchema = z.object({
    name: z
        .string()
        .min(2, { message: "Name must be at least 2 characters long" })
        .regex(/^[a-zA-Z0-9\s_-]+$/, { message: "Name must not contain special characters" })
        .trim()
});

function parseFormData(formData) {
    const rawData = {};

    for (const [key, value] of formData.entries()) {
        rawData[key] = value;
    }

    return rawData;
}

export async function create(formData) {
    const user = await getUser();

    if (!user) {
        return {
            success: false,
            message: "Unauthorized",
            errors: null
        };
    }

    const rawData = parseFormData(formData);
    const validatedFields = PlaygroundFormSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: null,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const exists = (await sql`
        SELECT
        FROM playground
        WHERE name = ${rawData.name}
        AND user_id = ${user.id};
    `).length !== 0;

    if (exists) {
        return {
            success: false,
            message: null,
            errors: {
                name: ["Name already used"]
            }
        };
    }

    const html = "<!DOCTYPE html>\n" +
        "<html>\n" +
        "    <head>\n" +
        "        <meta name=\"viewport\" content=\"width=device-width\">\n" +
        "        <link rel=\"stylesheet\" href=\"style.css\">\n" +
        "    </head>\n" +
        "    <body>\n" +
        "        <script src=\"script.js\"></script>\n" +
        "    </body>\n" +
        "</html>";
    const css = "";
    const js = "";

    const id = (await sql`
        INSERT INTO playground(name, user_id, html, css, js)
        VALUES(${rawData.name}, ${user.id}, ${html}, ${css}, ${js})
        RETURNING id;
    `)[0].id;

    revalidatePath("/");
    redirect(`/playground/${id}/edit`);
}

export async function editMetadata(formData) {
    const user = await getUser();

    if (!user) {
        return {
            success: false,
            message: "Unauthorized",
            errors: null
        };
    }

    const rawData = parseFormData(formData);
    const validatedFields = PlaygroundFormSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: null,
            errors: validatedFields.error.flatten().fieldErrors
        };
    }

    const exists = (await sql`
        SELECT
        FROM playground
        WHERE id = ${rawData.id}
        AND user_id = ${user.id};
    `).length !== 0;

    if (!exists) {
        return {
            success: false,
            message: "Playground not found",
            errors: null
        };
    }

    const nameExists = (await sql`
        SELECT
        FROM playground
        WHERE name = ${rawData.name}
        AND user_id = ${user.id};
    `).length !== 0;

    if (nameExists) {
        return {
            success: false,
            message: null,
            errors: {
                name: ["Name already used"]
            }
        };
    }

    await sql`
        UPDATE playground
        SET name = ${rawData.name}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ${rawData.id};
    `;

    revalidatePath("/");

    return {
        success: true,
        message: null,
        errors: null
    };
}

export async function editFile(formData) {
    const user = await getUser();

    if (!user) {
        return {
            success: false,
            message: "Unauthorized",
            errors: null
        };
    }

    const rawData = parseFormData(formData);

    const exists = (await sql`
        SELECT
        FROM playground
        WHERE id = ${rawData.id}
        AND user_id = ${user.id};
    `).length !== 0;

    if (!exists) {
        return {
            success: false,
            message: "Playground not found",
            errors: null
        };
    }

    switch (rawData.file) {
        case "index.html":
            await sql`
                UPDATE playground
                SET html = ${rawData.data}
                WHERE id = ${rawData.id}
                AND user_id = ${user.id};
            `;
            break;
        case "style.css":
            await sql`
                UPDATE playground
                SET css = ${rawData.data}
                WHERE id = ${rawData.id}
                AND user_id = ${user.id};
            `;
            break;
        case "script.js":
            await sql`
                UPDATE playground
                SET js = ${rawData.data}
                WHERE id = ${rawData.id}
                AND user_id = ${user.id};
            `;
    }

    return {
        success: true,
        message: null,
        errors: null
    };
}

export async function updateTimestamp(formData) {
    const user = await getUser();

    if (!user) {
        return {
            success: false,
            message: "Unauthorized",
            errors: null
        };
    }

    const rawData = parseFormData(formData);

    const exists = (await sql`
        SELECT
        FROM playground
        WHERE id = ${rawData.id}
        AND user_id = ${user.id};
    `).length !== 0;

    if (!exists) {
        return {
            success: false,
            message: "Playground not found",
            errors: null
        };
    }

    await sql`
        UPDATE playground
        SET updated_at = CURRENT_TIMESTAMP
        WHERE id = ${rawData.id};
    `;

    return {
        success: true,
        message: null,
        errors: null
    };
}

export async function del(formData) {
    const user = await getUser();

    if (!user) {
        return {
            success: false,
            message: "Unauthorized",
            errors: null
        };
    }

    const rawData = parseFormData(formData);

    const existingPlayground = (await sql`
        SELECT id
        FROM playground
        WHERE id = ${rawData.id}
        AND user_id = ${user.id};
    `)[0];

    if (!existingPlayground) {
        return {
            success: false,
            message: "Playground not found",
            errors: null
        };
    }

    await sql`
        DELETE
        FROM playground
        WHERE id = ${rawData.id};
    `;

    revalidatePath("/");

    return {
        success: true,
        message: null,
        errors: null
    };
}
