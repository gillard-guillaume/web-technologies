"use client";

import { useActionState } from "react";
import { createTask, type TaskActionState } from "@/src/lib/tasks";

const initialState: TaskActionState = {
  success: null,
};

export default function TaskForm() {
  const [state, formAction, isPending] = useActionState(
    createTask,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="mt-6 rounded-xl border border-[#A2C2D4]/40 p-6"
    >
      <h2 className="mb-4 text-xl font-bold text-[#F0E5D8]">Add a new task</h2>

      <section className="flex gap-3">
        <input
          name="inputTask"
          required
          placeholder="Enter new task..."
          className="min-w-0 flex-1 rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
        />

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] transition-colors hover:bg-[#003B5C] disabled:opacity-50"
        >
          {isPending ? "Adding..." : "Add Task"}
        </button>
      </section>

      {state.success === false && (
        <p className="mt-2 text-sm text-red-400">
          Unable to create task. Please try again.
        </p>
      )}

      {state.success === true && (
        <p className="mt-2 text-sm text-green-400">
          Task created successfully!
        </p>
      )}
    </form>
  );
}
