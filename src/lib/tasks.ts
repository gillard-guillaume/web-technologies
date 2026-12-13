"use server";

import { updateTag, cacheTag } from "next/cache";
import { eq } from "drizzle-orm";

import { db } from "@/src/db";
import { tasksTable } from "@/src/db/schema";

export type TaskActionState = {
  success: boolean | null;
};

export async function getTasks() {
  "use cache";
  cacheTag("taskCache");

  return await db.select().from(tasksTable);
}

export async function createTask(
  prevState: TaskActionState,
  formData: FormData,
) {
  const title = formData.get("inputTask")?.toString().trim();

  if (!title) return { success: false };

  try {
    await db.insert(tasksTable).values({ title });
    updateTag("taskCache");

    return { success: true };
  } catch (error) {
    console.error("Failed to create task:", error);
    return { success: false };
  }
}

export async function deleteTask(formData: FormData) {
  const taskId = formData.get("taskId")?.toString();
  if (!taskId) return { success: false };

  try {
    await db.delete(tasksTable).where(eq(tasksTable.id, taskId));
    updateTag("taskCache");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete task:", error);
    return { success: false };
  }
}

export async function toggleTaskDone(taskForm: FormData) {
  const taskId = taskForm.get("taskId")?.toString();
  const done = taskForm.get("done")?.toString() === "true";

  if (!taskId) return { success: false };

  try {
    await db
      .update(tasksTable)
      .set({ done: !done })
      .where(eq(tasksTable.id, taskId));

    updateTag("taskCache");
    return { success: true };
  } catch (error) {
    console.error("Failed to toggle task:", error);
    return { success: false };
  }
}
