import Link from "next/link";
import { CalendarDays } from "lucide-react";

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
  article: NewsArticle;
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsCard({ article }: Props) {
  const slug = article.slug?.current || article._id;

  return (
    <article className="group flex gap-3 overflow-hidden rounded-xl bg-surface-dark-card p-2 transition-shadow hover:shadow-md hover:shadow-black/20">
      <div className="relative h-16 w-20 shrink-0 self-center overflow-hidden rounded-lg bg-surface-dark-elevated">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="h-full w-full bg-surface-dark-elevated" />
        )}
      </div>
      <div className="min-w-0 flex-1 py-1">
        <div className="mb-1.5 flex items-center gap-2">
          {article.category && (
            <span className="rounded-full bg-green/20 px-2 py-0.5 typography-caption-sm font-bold uppercase text-green">
              {article.category}
            </span>
          )}
        </div>
        <Link href={`/actualites/${slug}`}>
          <h4 className="typography-body-sm font-bold text-on-dark line-clamp-2 transition-colors group-hover:text-green">
            {article.title}
          </h4>
        </Link>
        <div className="mt-1.5 flex items-center gap-1 typography-caption-sm text-on-dark-mute">
          <CalendarDays size={10} />
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      </div>
    </article>
  );
}
