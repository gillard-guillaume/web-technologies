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
    <form action={formAction} className="mt-6 bordered-box p-6">
      <h2 className="content-title mb-4">Add a new task</h2>

      <section className="flex gap-3">
        <input
          name="inputTask"
          required
          placeholder="Enter new task..."
          className="form-input"
        />

        <button type="submit" disabled={isPending} className="form-button">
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
