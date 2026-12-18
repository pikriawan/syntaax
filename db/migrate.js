const postgres = require("postgres");
require("dotenv").config();

const sql = postgres(process.env.DATABASE_URL);

async function migrate() {
    await sql`DROP TABLE IF EXISTS playground`;

    await sql`
        CREATE TABLE playground(
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            user_id TEXT NOT NULL REFERENCES "user"(id),
            name VARCHAR NOT NULL,
            html BYTEA,
            css BYTEA,
            js BYTEA,
            created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
    `;

    console.log("Migration successful");

    process.exit(0);
}

migrate();
