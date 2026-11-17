"use server";

import { cacheTag, updateTag } from "next/cache";

type blogArticle = {
  title: string;
  content: string;
  author: string;
  date: Date;
};

const articleList: blogArticle[];

export async function getTasks() {
  "use cache";
  cacheTag("articleCache");
  return articleList;
}

export async function createArticle(form: FormData) {
  const newArticle: blogArticle = form.get("inputArticle");
  if (newArticle) {
    articleList.push(newArticle);
  }
  updateTag("articleCache");
}
