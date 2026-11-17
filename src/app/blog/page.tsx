import { createArticle, getArticles } from "@/src/lib/blog";

export default async function Blog() {
  const articlesList = await getArticles();
  return (
    <section>
      <h1 className="text-2xl text-green-500"> Welcomme to My blog</h1>
      <ul className="list-disc list-inside">
        {articlesList.map((article, i) => (
          <li key={i}>
            Title :{article.title}, {article.date.toLocaleDateString("en-GB")},
            by {article.author}
            {article.content}
          </li>
        ))}
      </ul>

      <form action={createArticle}>
        <input name="title" />
        <textarea name="content" />
        <input name="author" />
        <input name="date" type="date" />

        <button type="submit">Add Article</button>
      </form>
    </section>
  );
}
