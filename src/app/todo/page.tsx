import { connection } from "next/server";
import { createTask, getTasks } from "@/src/lib/tasks";

export const instant = false;

export default async function TodoPage() {
  await connection();
  const taskList = await getTasks();
  return (
    <section>
      <h1 className="text-2xl text-green-500"> My tasks</h1>
      <ul className="list-disc list-inside">
        {taskList.map((task, i) => (
          <li key={i}>{task.title}</li>
        ))}
      </ul>

      <form action={createTask}>
        Enter new task : <input name="inputTask" />
        <button>Add Task</button>
      </form>
    </section>
  );
}
