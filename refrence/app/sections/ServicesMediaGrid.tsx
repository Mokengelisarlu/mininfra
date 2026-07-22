"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  File,
  Download,
} from "lucide-react";
import type { NewsItem } from "@/lib/newsData";

interface Props {
  latestNews: NewsItem[];
}

export default function ServicesMediaGrid({ latestNews }: Props) {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-3">

          <div className="lg:col-span-2 space-y-16">
            <div>
              <div className="mb-8 flex items-end justify-between">
                <div>
                  <span className="mb-2 inline-block rounded-full bg-drc-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-drc-blue">
                    Actualités
                  </span>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Dernières Nouvelles
                  </h3>
                </div>
                <button className="hidden items-center gap-2 text-sm font-bold text-drc-blue hover:underline lg:flex">
                  Tout voir <ArrowRight size={16} />
                </button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {latestNews.map((n, i) => (
                  <article key={i} className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
                    <div className="relative h-44 overflow-hidden">
                      <Link href={`/actualites/${n.id}`} className="block h-full w-full">
                        <img src={n.image} alt={n.title} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                      </Link>
                      <span className="absolute left-3 top-3 rounded-full bg-drc-blue px-2 py-0.5 text-[9px] font-bold uppercase text-white shadow-lg shadow-drc-blue/20">
                        {n.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                         <CalendarDays size={12} /> {n.date}
                      </div>
                      <Link href={`/actualites/${n.id}`}>
                        <h4 className="mt-2 text-base font-bold text-gray-900 group-hover:text-drc-blue line-clamp-2">
                          {n.title}
                        </h4>
                      </Link>
                      <Link href={`/actualites/${n.id}`} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-drc-blue">
                        Lire la suite <ArrowRight size={12} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">
              <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-drc-blue border border-gray-100">
                  <FileText size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Documents</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">Circulaires</h4>
                  <ul className="space-y-3">
                    {[
                      "Circulaire relative aux nouveaux tarifs",
                      "Note circulaire n°04/2026",
                      "Directives sur les marchés publics",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-50 text-red-600">
                            <File size={14} />
                          </div>
                          <span className="text-sm font-medium text-gray-700 group-hover:text-drc-red">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition hover:bg-drc-red hover:text-white" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">Communiqués</h4>
                  <ul className="space-y-3">
                    {[
                      "Communiqué de presse - Pont Lualaba",
                      "Avis au public - Travaux RN5",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                            <FileText size={14} />
                          </div>
                          <span className="text-sm font-medium text-gray-700 group-hover:text-drc-red">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition hover:bg-drc-red hover:text-white" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">Formulaires</h4>
                  <ul className="space-y-3">
                    {[
                      "Formulaire F1 - Permis de construire",
                      "Demande d'agrément technique",
                      "Formulaire de réclamation",
                    ].map((doc, i) => (
                      <li key={i} className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                            <FileText size={14} />
                          </div>
                          <span className="text-sm font-medium text-gray-700 group-hover:text-drc-red">{doc}</span>
                        </div>
                        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition hover:bg-drc-red hover:text-white" title="Télécharger">
                          <Download size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button className="mt-8 w-full rounded-xl bg-drc-red py-3 text-sm font-bold text-white shadow-lg shadow-drc-red/30 transition hover:bg-drc-red-light">
                Voir tous les documents
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
