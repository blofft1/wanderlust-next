// app/articles/[slug]/page.tsx
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/content/articles";

// Pre-build a page for every article at build time (fast, SEO-friendly).
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

// Set the browser tab title per article.
export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  return { title: article ? `${article.title} — Wanderlust` : "Not found" };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  return (
    <article className="article">
      <img className="article-hero" src={article.heroImage} alt={article.title} />
      <h1>{article.title}</h1>
      {article.body.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </article>
  );
}