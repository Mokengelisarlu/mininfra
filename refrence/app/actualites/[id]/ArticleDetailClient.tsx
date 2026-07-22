"use client";

import React from "react";
import { Footer } from "@/app/components";
import { Calendar, Clock, Tag, ArrowLeft, Share2, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.309 17.41z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

interface NewsArticle {
  _id: string;
  title: string;
  excerpt?: string;
  content?: string;
  category?: string;
  type?: string;
  date?: string;
  readTime?: string;
  isFeatured?: boolean;
  videoUrl?: string;
  slug: string;
  image?: string;
}

interface Props {
  article: NewsArticle;
}

export default function ArticleDetailClient({ article }: Props) {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <main className="bg-white">
        <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
          {article.image && (
            <img src={article.image} alt={article.title} loading="lazy" className="h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end pb-12">
            <div className="mx-auto max-w-4xl px-4 w-full">
              <nav className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70">
                <Link href="/actualites" className="hover:text-white transition">Actualités</Link>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-white">{article.category}</span>
              </nav>
              <h1 className="text-xl font-extrabold text-white md:text-3xl lg:text-4xl leading-tight">
                {article.title}
              </h1>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-6 border-b border-gray-100 pb-8 mb-8 text-sm font-medium text-gray-500">
                  {article.date && (
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-drc-blue/10 flex items-center justify-center text-drc-blue">
                        <Calendar size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Publié le</p>
                        <p className="text-gray-900">{article.date}</p>
                      </div>
                    </div>
                  )}
                  {article.readTime && (
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-drc-blue/10 flex items-center justify-center text-drc-blue">
                        <Clock size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Temps de lecture</p>
                        <p className="text-gray-900">{article.readTime}</p>
                      </div>
                    </div>
                  )}
                  {article.category && (
                    <div className="flex items-center gap-2 ml-auto">
                      <span className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-bold text-gray-600 flex items-center gap-2">
                        <Tag size={14} /> {article.category}
                      </span>
                    </div>
                  )}
                </div>

                {article.videoUrl && (
                  <div className="mb-12 overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/10">
                    <video controls className="w-full aspect-video" poster={article.image}>
                      <source src={article.videoUrl} type="video/mp4" />
                      Votre navigateur ne supporte pas la lecture de vidéos.
                    </video>
                  </div>
                )}

                {article.content && (
                  <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                  />
                )}

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Partager :</span>
                    <div className="flex gap-2">
                      {[
                        { Icon: FacebookIcon, label: "Facebook", href: "https://web.facebook.com/profile.php?id=61572038103330" },
                        { Icon: TwitterIcon, label: "Twitter", href: "#" },
                        { Icon: LinkedinIcon, label: "Linkedin", href: "#" },
                        { Icon: LinkIcon, label: "Copy", href: "#" }
                      ].map((social, i) => (
                        <a key={i} href={social.href} target={social.href !== "#" ? "_blank" : undefined} rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                          className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-100 text-gray-400 hover:bg-drc-blue hover:text-white hover:border-drc-blue transition-all"
                        >
                          <social.Icon size={18} />
                        </a>
                      ))}
                    </div>
                  </div>
                  <Link href="/actualites" className="flex items-center gap-2 font-bold text-drc-blue group">
                    <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
                    Toutes les actualités
                  </Link>
                </div>
              </div>

              <aside className="w-full lg:w-72 space-y-12">
                <div className="rounded-3xl bg-gray-900 p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Share2 size={80} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 relative z-10">Restez informé</h3>
                  <p className="text-gray-400 text-sm mb-6 relative z-10">Inscrivez-vous à notre newsletter pour recevoir les dernières mises à jour.</p>
                  <input type="email" placeholder="Votre email" className="w-full rounded-xl bg-white/10 border border-white/20 py-3 px-4 text-sm focus:outline-none focus:border-drc-blue mb-4" />
                  <button className="w-full rounded-xl bg-drc-blue py-3 font-bold text-sm hover:bg-drc-blue-dark transition">
                    S&apos;abonner
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
