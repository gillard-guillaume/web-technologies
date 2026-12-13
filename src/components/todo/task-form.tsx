import { createTask } from "@/src/lib/tasks";

export default function TaskForm() {
  return (
    <form action={createTask} className="flex gap-3 mt-6">
      <input
        name="inputTask"
        required
        placeholder="Enter new task..."
        className="min-w-0 flex-1 rounded-xl border border-[#A2C2D4]/30 bg-[#26343D] px-4 py-3 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4]/50 focus:border-[#A2C2D4] focus:ring-2 focus:ring-[#A2C2D4]/20"
      />
      <button
        type="submit"
        className="rounded-xl bg-[#A2C2D4] px-6 py-3 font-semibold text-[#1C252C] transition hover:brightness-110"
      >
        Add Task
      </button>
    </form>
  );
}
