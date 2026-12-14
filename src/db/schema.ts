/**
 * Database Schema
 * Defines the structure of the database tables.
 */
import { boolean, date, pgTable, text, uuid } from "drizzle-orm/pg-core";

// !!! Generate a new migration with `npx drizzle-kit generate` after every schema change.
export const tasksTable = pgTable("tasks", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  done: boolean().default(false).notNull(),
});

// !!! Generate a new migration with `npx drizzle-kit generate` after every schema change.
export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  username: text().notNull().unique(),
  password: text().notNull(),
  connected: boolean().default(false),
});

// !!! Generate a new migration with `npx drizzle-kit generate` after every schema change.
export const articlesTable = pgTable("articles", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
  userId: uuid()
    .notNull()
    .references(() => usersTable.id),
  date: date({ mode: "date" }).notNull(),
});
