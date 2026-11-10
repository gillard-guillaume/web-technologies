import { createTask, getTasks } from "@/lib/tasks";

export default async function () {
  const taskList = await getTasks();
  return (
    <section>
      <h1 className="text-2xl text-green-500"> My tasks</h1>
      <ul className="list-disc list-inside">
        {taskList.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>

      <form action={createTask}>
        Enter new task : <input name="inputTask" />
        <button>Add Task</button>
      </form>
    </section>
  );
}
