import { connection } from "next/server";
import Link from "next/link";

import { getArticles } from "@/src/lib/blog";
import { getCurrentUser } from "@/src/lib/auth";

import ArticleList from "@/src/components/blog/article-list";
import ArticleForm from "@/src/components/blog/article-form";

export default async function Blog() {
  await connection();

  let user = null;
  let articlesList = null;

  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Failed to get current user:", error);
  }

  try {
    articlesList = await getArticles();
  } catch (error) {
    console.error("Failed to load articles:", error);
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 border-b border-[#A2C2D4]/40 pb-4 text-3xl font-bold text-[#F0E5D8]">
        Welcome to My Blog
      </h1>

      {articlesList ? (
        <ArticleList articles={articlesList} />
      ) : (
        <p className="mb-6 rounded-xl border border-red-400/40 bg-red-400/10 p-6 text-center text-red-300">
          Unable to load articles. Please try again later.
        </p>
      )}

      {user ? (
        <div className="mt-8">
          <ArticleForm />
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-[#A2C2D4]/40 p-6 text-center">
          <p className="mb-4 text-[#F0E5D8]">
            You need to create an account or log in to publish an article.
          </p>

          <Link
            href="/auth"
            className="inline-block rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] transition-colors hover:bg-[#003B5C]"
          >
            Login / Sign Up
          </Link>
        </div>
      )}
    </section>
  );
}
