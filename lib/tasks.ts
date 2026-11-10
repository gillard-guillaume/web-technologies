"use server";
import { revalidateTag, updateTag } from "next/cache";
import { headers } from "next/headers";
import { cacheTag } from "next/cache";
import { redirect } from "next/navigation";

// indicatif mais read bar le bundler(compilateur)

const taskList: string[] = ["Learning async/await", "listenning"];

export async function getTasks() {
  "use cache";
  cacheTag("taskCache");
  return taskList;
}

export async function createTask(form: FormData) {
  const newTask = form.get("inputTask")?.toString();
  if (newTask) {
    taskList.push(newTask);
  }
  updateTag("taskCache");
  //Full reload
  //const currentPage = (await headers()).get("refer");
  //redirect(currentPage ?? "/todo");
}
