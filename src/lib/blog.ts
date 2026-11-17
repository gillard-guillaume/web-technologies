"use server";

import { cacheTag, updateTag } from "next/cache";

type blogArticle = {
  title: string;
  content: string;
  author: string;
  date: Date;
};

const articleList: blogArticle[] = [];

export async function createArticle(form: FormData) {
  const newArticle: blogArticle = {
    title: form.get("title") as string,
    content: form.get("content") as string,
    author: form.get("author") as string,
    date: new Date(form.get("date") as string),
  };
  if (newArticle) {
    articleList.push(newArticle);
  }
  updateTag("articleCache");
}

export async function getArticles() {
  return articleList;
}
