import { deleteTask, toggleTaskDone } from "@/src/lib/tasks";

type TaskItemProps = {
  task: {
    id: string;
    title: string;
    done: boolean;
  };
};

export default function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-xl border border-[#A2C2D4]/40 p-4 shadow-sm">
      <section className="flex items-center gap-3">
        <form action={toggleTaskDone}>
          <input type="hidden" name="taskId" value={task.id} />
          <input type="hidden" name="done" value={String(task.done)} />
          <button
            type="submit"
            aria-label={task.done ? "Reactivate task" : "Complete task"}
            className={`flex size-5 items-center justify-center rounded-full border border-[#A2C2D4] ${
              task.done ? "bg-[#A2C2D4]" : "bg-transparent"
            }`}
          >
            {task.done && (
              <span className="text-xs font-bold text-[#1C252C]">✓</span>
            )}
          </button>
        </form>

        <span
          className={
            task.done ? "text-[#A2C2D4] line-through" : "text-[#F0E5D8]"
          }
        >
          {task.title}
        </span>
      </section>

      <form action={deleteTask}>
        <input type="hidden" name="taskId" value={task.id} />
        <button
          type="submit"
          className="rounded-lg border border-red-400/50 px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-400/10 hover:border-red-400"
        >
          Delete
        </button>
      </form>
    </li>
  );
}
