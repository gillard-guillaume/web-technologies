import { createArticle, getArticles } from "@/src/lib/blog";

export default async function Blog() {
  const articlesList = await getArticles();

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 border-b border-[#A2C2D4]/40 pb-4 text-3xl font-bold text-[#F0E5D8]">
        Welcome to My Blog
      </h1>

      <ul className="mb-8 list-disc list-inside space-y-4">
        {articlesList.map((article, i) => (
          <li
            key={i}
            className="rounded-xl border border-[#A2C2D4]/40 p-4 text-[#F0E5D8]"
          >
            <h2 className="mb-2 text-xl font-bold">{article.title}</h2>

            <p className="mb-2 text-sm text-[#A2C2D4]">
              {article.date.toLocaleDateString("en-GB")} by {article.author}
            </p>

            <p className="leading-relaxed text-[#A2C2D4]">{article.content}</p>
          </li>
        ))}
      </ul>

      <form
        action={createArticle}
        className="flex flex-col gap-4 rounded-xl border border-[#A2C2D4]/40 p-6"
      >
        <h2 className="text-xl font-bold text-[#F0E5D8]">Add a new article</h2>

        <input
          name="title"
          placeholder="Article title"
          className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
        />

        <textarea
          name="content"
          placeholder="Write your article..."
          rows={5}
          className="resize-y rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
        />

        <input
          name="author"
          placeholder="Author"
          className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none placeholder:text-[#A2C2D4] focus:border-[#A2C2D4]"
        />

        <input
          name="date"
          type="date"
          className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none focus:border-[#A2C2D4]"
        />

        <button
          type="submit"
          className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] transition-colors hover:bg-[#003B5C]"
        >
          Add Article
        </button>
      </form>
    </section>
  );
}
