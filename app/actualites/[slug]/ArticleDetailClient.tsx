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

interface RelatedArticle {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  image?: string;
  date?: string;
}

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
  relatedNews?: RelatedArticle[];
}

interface Props {
  article: Article;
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

export default function ArticleDetailClient({ article }: Props) {
  const categoryClass = categoryColors[article.category || ""] || "bg-surface-soft text-ink";

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Hero image */}
        <section className="relative bg-canvas-dark overflow-hidden">
          <div className="relative h-[50vh] min-h-[400px] max-h-[600px]">
            {article.image ? (
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-surface-dark-elevated">
                <Newspaper size={80} className="text-on-dark/20" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
              <div className="mx-auto max-w-5xl">
                <Link
                  href="/actualites"
                  className="inline-flex items-center gap-2 typography-body-sm font-bold text-on-dark/70 transition-all duration-200 hover:text-green hover:gap-3 mb-6"
                >
                  <ArrowLeft size={16} />
                  Retour aux actualités
                </Link>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {article.category && (
                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${categoryClass}`}>
                      {article.category}
                    </span>
                  )}
                  {article.type && (
                    <span className="rounded-full bg-on-dark/10 px-3 py-1 text-xs font-bold text-on-dark uppercase tracking-wider">
                      {article.type}
                    </span>
                  )}
                </div>

                <h1 className="typography-display-lg text-on-dark mb-4">
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-on-dark/70 typography-body-sm">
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
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="mx-auto max-w-5xl px-4 py-12">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Excerpt */}
              {article.excerpt && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <p className="typography-body-lg text-ink leading-relaxed italic">
                    {article.excerpt}
                  </p>
                </div>
              )}

              {/* Video */}
              {article.videoUrl && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <h2 className="typography-heading-lg text-ink mb-4 border-l-4 border-green pl-4">
                    Vidéo
                  </h2>
                  <div className="relative w-full aspect-video">
                    <iframe
                      src={article.videoUrl}
                      title={article.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full rounded-xl"
                    />
                  </div>
                </div>
              )}

              {/* Body */}
              {article.body && article.body.length > 0 && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <h2 className="typography-heading-lg text-ink mb-6 border-l-4 border-green pl-4">
                    Contenu
                  </h2>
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
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info card */}
              <div className="rounded-2xl bg-white p-6 shadow-md border border-hairline-light sticky top-24">
                <h3 className="typography-heading-md text-ink mb-5 pb-3 border-b border-hairline-light">
                  Informations
                </h3>
                <div className="space-y-4">
                  {/* Category */}
                  {article.category && (
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                        <Newspaper size={16} className="text-green" />
                      </div>
                      <div>
                        <p className="text-xs text-mute-light uppercase tracking-wider">Catégorie</p>
                        <p className="typography-body-sm font-medium text-ink">{article.category}</p>
                      </div>
                    </div>
                  )}

                  {/* Date */}
                  {article.date && (
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                        <Calendar size={16} className="text-green" />
                      </div>
                      <div>
                        <p className="text-xs text-mute-light uppercase tracking-wider">Date</p>
                        <p className="typography-body-sm font-medium text-ink">{formatDate(article.date)}</p>
                      </div>
                    </div>
                  )}

                  {/* Read time */}
                  {article.readTime && (
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                        <Clock size={16} className="text-green" />
                      </div>
                      <div>
                        <p className="text-xs text-mute-light uppercase tracking-wider">Durée de lecture</p>
                        <p className="typography-body-sm font-medium text-ink">{article.readTime}</p>
                      </div>
                    </div>
                  )}

                  {/* Author */}
                  {article.author?.name && (
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                        <User size={16} className="text-green" />
                      </div>
                      <div>
                        <p className="text-xs text-mute-light uppercase tracking-wider">Auteur</p>
                        <p className="typography-body-sm font-medium text-ink">{article.author.name}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related articles */}
        {article.relatedNews && article.relatedNews.length > 0 && (
          <section className="bg-surface-soft">
            <div className="section-spacing">
              <div className="content-container">
                <div className="text-center mb-12">
                  <h2 className="typography-heading-xl text-ink mb-3">
                    Actualités similaires
                  </h2>
                  <div className="flex justify-center gap-2 mb-4">
                    <div className="w-12 h-0.5 bg-green rounded-full" />
                    <div className="w-3 h-0.5 bg-green/50 rounded-full" />
                  </div>
                  <p className="max-w-2xl mx-auto typography-body-sm text-body-light">
                    Découvrez d&apos;autres actualités du ministère
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {article.relatedNews.map((ra) => (
                    <RelatedCard key={ra._id} article={ra} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

function RelatedCard({ article }: { article: RelatedArticle }) {
  const categoryClass = categoryColors[article.category || ""] || "bg-surface-soft text-ink";

  const content = (
    <div className="group rounded-2xl bg-white border border-hairline-light overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-1 h-full">
      <div className="relative h-40 overflow-hidden">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-surface-soft">
            <Newspaper size={32} className="text-ink/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {article.category && (
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${categoryClass}`}>
              {article.category}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        {article.date && (
          <div className="flex items-center gap-1 text-xs text-mute-light mb-2">
            <Calendar size={12} />
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </div>
        )}
        <h3 className="typography-body-md font-medium text-ink leading-snug line-clamp-2">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="mt-2 typography-body-sm text-body-light line-clamp-2">
            {article.excerpt}
          </p>
        )}
      </div>
    </div>
  );

  if (article.slug?.current) {
    return (
      <Link href={`/actualites/${article.slug.current}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
