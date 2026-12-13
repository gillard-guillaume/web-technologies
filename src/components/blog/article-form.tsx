"use client";

import { useActionState } from "react";
import { createArticle, type ArticleActionState } from "@/src/lib/blog";

const initialState: ArticleActionState = {
  success: null,
};

export default function ArticleForm() {
  const [state, formAction, isPending] = useActionState(
    createArticle,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="flex flex-col gap-4 rounded-xl border border-[#A2C2D4]/40 p-6"
    >
      <h2 className="text-xl font-bold text-[#F0E5D8]">Add a new article</h2>

      <input
        name="title"
        placeholder="Article title"
        required
        className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
      />

      <textarea
        name="content"
        placeholder="Write your article..."
        rows={5}
        required
        className="resize-y rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
      />

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] transition-colors hover:bg-[#003B5C] disabled:opacity-50"
      >
        {isPending ? "Adding..." : "Add Article"}
      </button>

      {state.success === false && (
        <p className="mt-2 text-sm text-red-400">
          Unable to create article. Please try again.
        </p>
      )}

      {state.success === true && (
        <p className="mt-2 text-sm text-green-400">
          Article created successfully!
        </p>
      )}
    </form>
  );
}
