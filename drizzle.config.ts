import { defineConfig } from 'drizzle-kit';

const config = defineConfig({
    out: './src/orm/migrations',
    schema: './src/orm/tables',
    dialect: 'postgresql',
    dbCredentials: {
        host: process.env.DB_HOST!,
        port: parseInt(process.env.DB_PORT!, 10),
        database: process.env.DB_DATABASE!,
        user: process.env.DB_USERNAME!,
        password: process.env.DB_PASSWORD!,
        ssl: {
            rejectUnauthorized: false,
        }
    }
})

export default config;
