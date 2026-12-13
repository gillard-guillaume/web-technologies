import { getTasks } from "@/src/lib/tasks";
import TaskItem from "./task-item";

export default async function TaskList() {
  const taskList = await getTasks();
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
