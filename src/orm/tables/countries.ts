import { uuid, pgTable, varchar, text } from "drizzle-orm/pg-core";

export const countries = pgTable("countries", {
    id: uuid().primaryKey().defaultRandom(),
    code: varchar({ length: 5 }).notNull().unique(),
    name: text().notNull()
});

export type CountrySelect = typeof countries.$inferSelect;
export type CountryInsert = typeof countries.$inferInsert;
