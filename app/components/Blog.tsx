"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  File,
  Download,
  Play,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  category?: string;
  type?: string;
  image?: string;
  publishedAt?: string;
  readTime?: string;
  isFeatured?: boolean;
  videoUrl?: string;
  author?: { name: string };
}

interface Props {
  posts?: Post[];
}

export default function Blog({ posts }: Props) {
  const displayPosts = posts?.length ? posts : [];

  return (
    <section className="bg-surface-soft py-16 px-4 snap-start">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-16">
            <ScrollReveal delay={0}>
              <div>
                <div className="mb-8 flex items-end justify-between">
                <div>
                  <span className="mb-2 inline-block rounded-full bg-green/10 px-3 py-1 typography-caption-sm font-semibold uppercase tracking-widest text-green">
                    Actualités
                  </span>
                  <h3 className="typography-display-md text-ink">
                    Dernières Nouvelles
                  </h3>
                </div>
                <Link href="/actualites" className="hidden items-center gap-2 typography-body-sm font-bold text-green hover:underline lg:flex">
                  Tout voir <ArrowRight size={16} />
                </Link>
              </div>
              {displayPosts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {displayPosts.slice(0, 4).map((post) => (
                    <article key={post._id} className="group overflow-hidden rounded-2xl bg-canvas-light shadow-md transition hover:shadow-xl">
                      <div className="relative h-44 overflow-hidden">
                        <Link href={`/actualites/${post.slug?.current}`} className="block h-full w-full">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                          ) : (
                            <div className="h-full w-full bg-surface-soft" />
                          )}
                        </Link>
                        {post.category && (
                          <span className="absolute left-3 top-3 rounded-full bg-green px-2 py-0.5 typography-caption-sm font-bold uppercase text-on-green shadow-lg shadow-green/20">
                            {post.category}
                          </span>
                        )}
                        {post.type === "video" && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white">
                              <Play size={20} fill="currentColor" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 typography-caption-sm text-mute-light">
                          <CalendarDays size={12} />
                          {post.publishedAt && (
                            <time dateTime={post.publishedAt}>
                              {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </time>
                          )}
                          {post.readTime && (
                            <> · {post.readTime}</>
                          )}
                        </div>
                        <Link href={`/actualites/${post.slug?.current}`}>
                          <h4 className="mt-2 typography-body-sm font-bold text-ink group-hover:text-green line-clamp-2">
                            {post.title}
                          </h4>
                        </Link>
                        {post.excerpt && (
                          <p className="mt-1 typography-caption-md text-body-light line-clamp-2">
                            {post.excerpt}
                          </p>
                        )}
                        <Link href={`/actualites/${post.slug?.current}`} className="mt-3 inline-flex items-center gap-1 typography-caption-sm font-bold text-green">
                          Lire la suite <ArrowRight size={12} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-canvas-light p-12 text-center">
                  <p className="typography-body-md text-mute-light">
                    Aucune actualité pour le moment.
                  </p>
                </div>
              )}
            </div>
            </ScrollReveal>
          </div>

          <div className="space-y-8">
            <ScrollReveal delay={150}>
            <div className="rounded-3xl border border-hairline-light bg-canvas-light p-6">
              <div className="mb-6 flex items-center gap-2 border-b border-hairline-light pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-soft text-green border border-hairline-light">
                  <FileText size={20} />
                </div>
                <h3 className="typography-heading-lg text-ink">Documents</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="mb-3 typography-caption-sm font-bold uppercase tracking-widest text-mute-light">Circulaires</h4>
                  <ul className="space-y-3">
                    {[
                      "Circulaire relative aux nouveaux tarifs",
                      "Note circulaire n°04/2026",
                      "Directives sur les marchés publics",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-surface-soft">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-50 text-red-600">
                            <File size={14} />
                          </div>
                          <span className="typography-body-sm font-medium text-ink">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-soft text-mute-light transition hover:bg-green hover:text-on-green" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 typography-caption-sm font-bold uppercase tracking-widest text-mute-light">Communiqués</h4>
                  <ul className="space-y-3">
                    {[
                      "Communiqué de presse - Pont Lualaba",
                      "Avis au public - Travaux RN5",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-surface-soft">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                            <FileText size={14} />
                          </div>
                          <span className="typography-body-sm font-medium text-ink">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-soft text-mute-light transition hover:bg-green hover:text-on-green" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 typography-caption-sm font-bold uppercase tracking-widest text-mute-light">Formulaires</h4>
                  <ul className="space-y-3">
                    {[
                      "Formulaire F1 - Permis de construire",
                      "Demande d'agrément technique",
                      "Formulaire de réclamation",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-surface-soft">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                            <FileText size={14} />
                          </div>
                          <span className="typography-body-sm font-medium text-ink">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-soft text-mute-light transition hover:bg-green hover:text-on-green" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href="/documents" className="mt-8 block w-full rounded-xl bg-green py-3 typography-body-sm font-bold text-on-green text-center transition hover:bg-green-pressed">
                Voir tous les documents
              </Link>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
