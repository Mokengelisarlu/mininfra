"use client";

import React from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Newspaper,
} from "lucide-react";

interface Article {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  type?: string;
  image?: string;
  date?: string;
  readTime?: string;
  isFeatured?: boolean;
  videoUrl?: string;
  author?: { name: string };
  body?: PortableTextBlock[];
}

interface SidebarItem {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  image?: string;
  date?: string;
}

interface Props {
  article: Article;
  sidebarItems: SidebarItem[];
}

const categoryColors: Record<string, string> = {
  Travaux: "bg-amber-500/10 text-amber-700",
  Programme: "bg-blue-500/10 text-blue-700",
  Accord: "bg-green/10 text-green",
  Médias: "bg-purple-500/10 text-purple-700",
  Annonce: "bg-cyan-500/10 text-cyan-700",
};

function formatDate(dateStr?: string) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ArticleDetailClient({ article, sidebarItems }: Props) {
  const categoryClass = categoryColors[article.category || ""] || "bg-surface-soft text-ink";

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Content grid + Sidebar */}
        <section className="mx-auto max-w-7xl px-4 pt-10">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 typography-body-sm font-bold text-mute-light transition-all duration-200 hover:text-green hover:gap-3 mb-6"
          >
            <ArrowLeft size={16} />
            Retour aux actualités
          </Link>

          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                {article.category && (
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${categoryClass}`}>
                    {article.category}
                  </span>
                )}
                {article.type && (
                  <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-bold text-mute-light uppercase tracking-wider">
                    {article.type}
                  </span>
                )}
              </div>

              <h1 className="typography-display-lg text-ink">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-5 text-mute-light typography-body-sm pb-8 border-b border-hairline-light">
                {article.date && (
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} className="text-green" />
                    <time dateTime={article.date}>{formatDate(article.date)}</time>
                  </div>
                )}
                {article.readTime && (
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-green" />
                    <span>{article.readTime}</span>
                  </div>
                )}
                {article.author?.name && (
                  <div className="flex items-center gap-1.5">
                    <User size={16} className="text-green" />
                    <span>{article.author.name}</span>
                  </div>
                )}
              </div>

              {/* Featured image or video */}
              {article.type === "video" && article.videoUrl ? (
                <div className="rounded-2xl overflow-hidden border border-hairline-light">
                  <div className="relative w-full aspect-video">
                    <iframe
                      src={article.videoUrl}
                      title={article.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                </div>
              ) : article.image ? (
                <div className="rounded-2xl overflow-hidden border border-hairline-light">
                  <img loading="lazy"
                    src={article.image}
                    alt={article.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-[40vh] flex items-center justify-center bg-surface-soft rounded-2xl border border-hairline-light">
                  <Newspaper size={64} className="text-ink/10" />
                </div>
              )}

              {/* Excerpt */}
              {article.excerpt && (
                <p className="typography-body-lg text-body-light leading-relaxed italic">
                  {article.excerpt}
                </p>
              )}

              {/* Body */}
              {article.body && article.body.length > 0 && (
                <div className="typography-body-md text-body-light leading-relaxed">
                    <PortableText
                      value={article.body}
                      components={{
                        block: {
                          normal: ({ children }) => <p className="mb-4">{children}</p>,
                          h2: ({ children }) => <h2 className="typography-heading-lg text-ink mt-8 mb-4">{children}</h2>,
                          h3: ({ children }) => <h3 className="typography-heading-md text-ink mt-6 mb-3">{children}</h3>,
                          blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-green pl-6 py-2 italic my-6 text-ink/80">
                              {children}
                            </blockquote>
                          ),
                        },
                        list: {
                          bullet: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,
                          number: ({ children }) => <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>,
                        },
                        listItem: {
                          bullet: ({ children }) => <li>{children}</li>,
                          number: ({ children }) => <li>{children}</li>,
                        },
                        marks: {
                          strong: ({ children }) => <strong className="font-bold text-ink">{children}</strong>,
                          em: ({ children }) => <em>{children}</em>,
                          link: ({ children, value }) => (
                            <a
                              href={value.href}
                              className="text-green font-medium hover:underline"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {children}
                            </a>
                          ),
                        },
                      }}
                    />
                  </div>
              )}
            </div>

            {/* Right sidebar */}
            <aside className="space-y-6">
              <div className="rounded-2xl bg-white p-6 shadow-md border border-hairline-light sticky top-24">
                <h3 className="typography-heading-md text-ink mb-2 pb-3 border-b border-hairline-light">
                  À ne pas manquer
                </h3>
                <div className="space-y-4 mt-4">
                  {sidebarItems.length > 0 ? (
                    sidebarItems.map((item) => (
                      <RelatedSidebarCard key={item._id} article={item} />
                    ))
                  ) : (
                    <p className="typography-body-sm text-mute-light">Aucune actualité similaire.</p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function RelatedSidebarCard({ article }: { article: SidebarItem }) {
  const categoryClass = categoryColors[article.category || ""] || "bg-surface-soft text-ink";

  const content = (
    <div className="group flex gap-3 items-start">
      <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-surface-soft">
            <Newspaper size={20} className="text-ink/20" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        {article.category && (
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1 ${categoryClass}`}>
            {article.category}
          </span>
        )}
        <h4 className="typography-body-sm font-medium text-ink leading-snug line-clamp-2 group-hover:text-green transition-colors">
          {article.title}
        </h4>
        {article.date && (
          <div className="flex items-center gap-1 text-xs text-mute-light mt-1">
            <Calendar size={10} />
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </div>
        )}
      </div>
    </div>
  );

  if (article.slug?.current) {
    return (
      <Link href={`/actualites/${article.slug.current}`} className="block pb-3 border-b border-hairline-light last:border-0 last:pb-0">
        {content}
      </Link>
    );
  }

  return content;
}
