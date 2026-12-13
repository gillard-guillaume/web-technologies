import type { getArticles } from "@/src/lib/blog";
import { getCurrentUser } from "@/src/lib/auth";
import ArticleItem from "./article-item";

type ArticleListProps = {
  articles: Awaited<ReturnType<typeof getArticles>>;
};

export default async function ArticleList({ articles }: ArticleListProps) {
  const user = await getCurrentUser();

  return (
    <ul className="mb-8 list-disc list-inside space-y-4">
      {articles.map((article) => (
        <ArticleItem key={article.id} article={article} isLoggedIn={!!user} />
      ))}
    </ul>
  );
}
