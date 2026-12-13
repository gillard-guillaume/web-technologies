import { connection } from "next/server";

import TaskList from "@/src/components/todo/task-list";
import TaskForm from "@/src/components/todo/task-form";

export default async function TodoPage() {
  await connection();
  return (
    <article className="min-h-screen justify-center px-6 py-16 text-[#F0E5D8]">
      <h1 className="mb-8 text-4xl font-bold">Task Manager</h1>
      <TaskList />
      <TaskForm />
    </article>
  );
}
