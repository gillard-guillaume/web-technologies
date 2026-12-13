"use server";
import { updateTag } from "next/cache";
import { cacheTag } from "next/cache";
import { db } from "@/src/db";
import { tasksTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export async function getTasks() {
  "use cache";
  cacheTag("taskCache");
  const taskList = await db.select().from(tasksTable);
  return taskList;
}

export async function createTask(createTaskForm: FormData) {
  const newTask = createTaskForm.get("inputTask")?.toString();
  if (newTask) {
    await db.insert(tasksTable).values({ title: newTask });
  }
  updateTag("taskCache");
}

export async function deleteTask(deleteTaskForm: FormData) {
  const taskId = deleteTaskForm.get("taskId")?.toString();
  if (!taskId) return;

  await db.delete(tasksTable).where(eq(tasksTable.id, taskId));
  updateTag("taskCache");
}

export async function toggleTaskDone(taskForm: FormData) {
  const taskId = taskForm.get("taskId")?.toString();
  const done = taskForm.get("done")?.toString() === "true";

  if (!taskId) return;

  await db
    .update(tasksTable)
    .set({ done: !done })
    .where(eq(tasksTable.id, taskId));

  updateTag("taskCache");
}
