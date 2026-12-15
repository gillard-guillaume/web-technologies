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
    <form action={formAction} className="flex flex-col gap-4 bordered-box p-6">
      <h2 className="content-title">Add a new article</h2>

      <input
        name="title"
        placeholder="Article title"
        required
        className="form-input"
      />

      <textarea
        name="content"
        placeholder="Write your article..."
        rows={5}
        required
        className="form-input resize-y"
      />

      <button type="submit" disabled={isPending} className="form-button">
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
