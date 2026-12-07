/**
 * Database Schema
 * Defines the structure of the database tables.
 */
import { boolean, pgTable, text, uuid } from "drizzle-orm/pg-core";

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
