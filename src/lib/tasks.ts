"use server";
import { updateTag } from "next/cache";
//import { headers } from "next/headers";
import { cacheTag } from "next/cache";
//import { redirect } from "next/navigation";
import { db } from "@/src/db";
import { tasksTable } from "@/src/db/schema";

// indicatif mais read bar le bundler(compilateur)

//const taskList: string[] = ["Learning async/await", "listenning"];

export async function getTasks() {
  "use cache";
  cacheTag("taskCache");
  const taskList = await db.select().from(tasksTable);
  return taskList;
}

export async function createTask(Taskform: FormData) {
  const newTask = Taskform.get("inputTask")?.toString();
  if (newTask) {
    await db.insert(tasksTable).values({ title: newTask });
  }
  updateTag("taskCache");
  //Full reload
  //const currentPage = (await headers()).get("refer");
  //redirect(currentPage ?? "/todo");
}
