/**
 * Database Schema
 * Defines the structure of the database tables.
 */
import { boolean, date, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const tasksTable = pgTable("tasks", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  done: boolean().default(false).notNull(),
});

export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  username: text().notNull().unique(),
  password: text().notNull(),
  connected: boolean().default(false),
});

export const articlesTable = pgTable("articles", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
  userId: uuid()
    .notNull()
    .references(() => usersTable.id),
  date: date({ mode: "date" }).notNull(),
});
