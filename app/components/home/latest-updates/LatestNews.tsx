import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NewsCard from "./NewsCard";

interface NewsArticle {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  image?: string;
  publishedAt?: string;
}

interface Props {
  articles: NewsArticle[];
}

export default function LatestNews({ articles }: Props) {
  const displayArticles = articles.slice(0, 3);

  return (
    <section className="flex flex-col justify-between">
      <h3 className="mb-5 typography-heading-lg font-semibold text-on-dark">
        Dernières Actualités
      </h3>

      <div className="grid grid-rows-3 gap-4">
        {displayArticles.map((article) => (
          <NewsCard key={article._id} article={article} />
        ))}
      </div>

      <Link
        href="/actualites"
        className="mt-5 inline-flex items-center gap-2 typography-body-sm font-bold text-green transition-colors hover:underline"
      >
        Voir toutes les actualités <ArrowRight size={16} />
      </Link>
    </section>
  );
}
