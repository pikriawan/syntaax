const postgres = require("postgres");
require("dotenv").config();

const sql = postgres(process.env.DATABASE_URL);

async function migrate() {
    await sql`DROP TABLE IF EXISTS file`;
    await sql`DROP TABLE IF EXISTS playground`;

    await sql`
        CREATE TABLE playground(
            id INT GENERATED ALWAYS AS IDENTITY,
            user_id TEXT NOT NULL,
            playground_id TEXT NOT NULL,
            name VARCHAR(255) NOT NULL,
            created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY(id),
            CONSTRAINT fk_user
                FOREIGN KEY(user_id)
                REFERENCES "user"(id)
        );
    `;

    await sql`
        CREATE TABLE file(
            id INT GENERATED ALWAYS AS IDENTITY,
            playground_id INT NOT NULL,
            path VARCHAR(255) NOT NULL,
            content BYTEA,
            created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY(id),
            CONSTRAINT fk_playground
                FOREIGN KEY(playground_id)
                REFERENCES playground(id)
        );
    `;

    console.log("Migration successful");

    process.exit(0);
}

migrate();
