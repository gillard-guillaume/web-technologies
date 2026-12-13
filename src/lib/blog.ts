"use server";

import { updateTag, cacheTag } from "next/cache";
import { eq, and } from "drizzle-orm";

import { db } from "@/src/db";
import { articlesTable, usersTable } from "@/src/db/schema";
import { getCurrentUser } from "@/src/lib/auth";

export type ArticleActionState = {
  success: boolean | null;
};

export async function getArticles() {
  "use cache";
  cacheTag("articleCache");

  return await db
    .select({
      id: articlesTable.id,
      title: articlesTable.title,
      content: articlesTable.content,
      date: articlesTable.date,
      author: usersTable.username,
    })
    .from(articlesTable)
    .innerJoin(usersTable, eq(articlesTable.userId, usersTable.id));
}

export async function createArticle(
  prevState: ArticleActionState,
  articleForm: FormData,
): Promise<ArticleActionState> {
  const user = await getCurrentUser();

  if (!user) {
    return { success: false };
  }

  const newArticle = {
    title: articleForm.get("title") as string,
    content: articleForm.get("content") as string,
    userId: user.id,
    date: new Date(),
  };

  try {
    await db.insert(articlesTable).values(newArticle);
    updateTag("articleCache");

    return { success: true };
  } catch (error) {
    console.error("Failed to create article:", error);
    return { success: false };
  }
}

export async function updateArticle(
  prevState: ArticleActionState,
  articleForm: FormData,
) {
  const user = await getCurrentUser();
  if (!user) return { success: false };

  const articleId = articleForm.get("articleId")?.toString();
  if (!articleId) return { success: false };

  const updatedArticle = {
    title: articleForm.get("title")?.toString(),
    content: articleForm.get("content")?.toString(),
  };

  if (!updatedArticle.title || !updatedArticle.content) {
    return { success: false };
  }

  try {
    await db
      .update(articlesTable)
      .set(updatedArticle)
      .where(
        and(eq(articlesTable.id, articleId), eq(articlesTable.userId, user.id)),
      );

    updateTag("articleCache");
    return { success: true };
  } catch (error) {
    console.error("Failed to update article:", error);
    return { success: false };
  }
}

export async function deleteArticle(articleForm: FormData) {
  const user = await getCurrentUser();
  if (!user) return;

  const articleId = articleForm.get("articleId")?.toString();
  if (!articleId) return;

  try {
    await db
      .delete(articlesTable)
      .where(
        and(eq(articlesTable.id, articleId), eq(articlesTable.userId, user.id)),
      );

    updateTag("articleCache");
  } catch (error) {
    console.error("Failed to delete article:", error);
  }
}
