import { connection } from "next/server";
import { createTask, getTasks } from "@/src/lib/tasks";

export const instant = false;

export default async function TodoPage() {
  await connection();
  const taskList = await getTasks();
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 border-b border-[#A2C2D4]/40 pb-4 text-3xl font-bold text-[#F0E5D8]">
        My tasks
      </h1>
      <ul className="mb-8 list-disc list-inside space-y-3">
        {taskList.map((task, i) => (
          <li
            key={i}
            className="rounded-xl border border-[#A2C2D4]/40 p-4 text-[#F0E5D8]"
          >
            {task.title}
          </li>
        ))}
      </ul>

      <form
        action={createTask}
        className="flex flex-col gap-4 rounded-xl border border-[#A2C2D4]/40 p-6 sm:flex-row"
      >
        <input
          name="inputTask"
          placeholder="Enter a new task..."
          className="min-w-0 flex-1 rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
        />
        <button
          type="submit"
          className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] transition-colors hover:bg-[#003B5C]"
        >
          Add Task
        </button>
      </form>
    </section>
  );
}
