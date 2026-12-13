"use client";

import { useState, useActionState } from "react";
import type { getArticles, ArticleActionState } from "@/src/lib/blog";
import { deleteArticle, updateArticle } from "@/src/lib/blog";

type Article = Awaited<ReturnType<typeof getArticles>>[number];

type ArticleItemProps = {
  article: Article;
  isLoggedIn: boolean;
};

const initialState: ArticleActionState = {
  success: null,
};

export default function ArticleItem(props: ArticleItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const [state, formAction, isPending] = useActionState(
    updateArticle,
    initialState,
  );

  return (
    <li className="rounded-xl border border-[#A2C2D4]/40 p-4 text-[#F0E5D8]">
      {isEditing ? (
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="articleId" value={props.article.id} />

          <input
            name="title"
            defaultValue={props.article.title}
            required
            className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none focus:border-[#A2C2D4]"
          />

          <textarea
            name="content"
            defaultValue={props.article.content}
            required
            rows={5}
            className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none focus:border-[#A2C2D4]"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-[#005B5C] px-4 py-2 font-semibold transition-colors hover:bg-[#003B5C] disabled:opacity-50"
            >
              {isPending ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-lg border border-[#A2C2D4]/40 px-4 py-2 transition-colors hover:bg-[#003B5C]"
            >
              Cancel
            </button>
          </div>

          {state.success === false && (
            <p className="text-sm text-red-400">
              Unable to update article. Please try again.
            </p>
          )}

          {state.success === true && (
            <p className="text-sm text-green-400">
              Article updated successfully!
            </p>
          )}
        </form>
      ) : (
        <>
          <h2 className="mb-2 text-xl font-bold">{props.article.title}</h2>

          <p className="mb-2 text-sm text-[#A2C2D4]">
            {props.article.date.toLocaleDateString("en-GB")} by{" "}
            {props.article.author}
          </p>

          <p className="leading-relaxed text-[#A2C2D4]">
            {props.article.content}
          </p>

          {props.isLoggedIn && (
            <div className="mt-4 flex gap-3">
              <form action={deleteArticle}>
                <input
                  type="hidden"
                  name="articleId"
                  value={props.article.id}
                />

                <button
                  type="submit"
                  className="rounded-lg bg-red-700 px-4 py-2 font-semibold transition-colors hover:bg-red-800"
                >
                  Delete
                </button>
              </form>

              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="rounded-lg bg-[#005B5C] px-4 py-2 font-semibold transition-colors hover:bg-[#003B5C]"
              >
                Edit
              </button>
            </div>
          )}
        </>
      )}
    </li>
  );
}
