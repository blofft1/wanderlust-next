// app/articles/[slug]/page.tsx
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/content/articles";

// Pre-build a page for every article at build time (fast, SEO-friendly).
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

// Set the browser tab title per article.
// Next.js 16: `params` is a Promise and must be awaited.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return { title: article ? `${article.title} — Wanderlust` : "Not found" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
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