// components/Cards.tsx
import Link from "next/link";
import { articles } from "@/content/articles";

export default function Cards() {
  return (
    <section className="cards">
      {articles.map((article) => (
        <Link key={article.slug} href={`/articles/${article.slug}`} className="card">
          <img src={article.heroImage} alt={article.title} />
          <div className="card-body">
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}