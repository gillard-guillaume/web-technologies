import { connection } from "next/server";

import { getTasks } from "@/src/lib/tasks";
import TaskItem from "./task-item";

export default async function TaskList() {
  await connection();

  let taskList: Awaited<ReturnType<typeof getTasks>>;

  try {
    taskList = await getTasks();
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }

  const activeTasks = taskList.filter((task) => !task.done);
  const completedTasks = taskList.filter((task) => task.done);

  return (
    <section className="mt-8 space-y-8">
      <section>
        <h2 className="mb-4 text-xl font-semibold text-[#F0E5D8]">
          Active task
        </h2>

        <ul className="space-y-3">
          {activeTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[#F0E5D8]">
          Completed task
        </h2>

        <ul className="space-y-3">
          {completedTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      </section>
    </section>
  );
}
