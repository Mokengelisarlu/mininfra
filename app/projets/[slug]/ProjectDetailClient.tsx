"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Building2,
  Clock,
  CheckCircle2,
  Construction,
  Hammer,
} from "lucide-react";

interface GalleryImage {
  url: string;
  alt?: string;
}

interface Project {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  description?: string;
  category?: string;
  location?: string;
  image?: string;
  gallery?: GalleryImage[];
  status?: string;
  progress?: number;
  contractor?: string;
  startDate?: string;
  endDate?: string;
  publishedAt?: string;
}

interface RelatedProject {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  location?: string;
  image?: string;
  status?: string;
  progress?: number;
}

interface Props {
  project: Project;
  related: RelatedProject[];
}

const categoryLabels: Record<string, string> = {
  route: "Route",
  pont: "Pont",
  batiment: "Bâtiment",
  eau: "Eau & Assainissement",
  energie: "Énergie",
  urbanisme: "Urbanisme",
};

const statusConfig: Record<string, { label: string; icon: React.ReactNode; bg: string; text: string }> = {
  ongoing: {
    label: "En cours",
    icon: <Construction size={14} />,
    bg: "bg-amber-500/10",
    text: "text-amber-700",
  },
  completed: {
    label: "Terminé",
    icon: <CheckCircle2 size={14} />,
    bg: "bg-green/10",
    text: "text-green",
  },
  planned: {
    label: "Planifié",
    icon: <Clock size={14} />,
    bg: "bg-on-dark/10",
    text: "text-mute-light",
  },
};

function formatDate(dateStr?: string) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}

export default function ProjectDetailClient({ project, related }: Props) {
  const status = statusConfig[project.status || "ongoing"];
  const allImages: GalleryImage[] = [];
  if (project.image) allImages.push({ url: project.image, alt: project.title });
  if (project.gallery) allImages.push(...project.gallery);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    if (allImages.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % allImages.length);
  }, [allImages.length]);

  // Auto-slide
  useEffect(() => {
    if (isPaused || allImages.length <= 1) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, allImages.length]);

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Back link */}
        <section className="mx-auto max-w-7xl px-4 pt-10">
          <Link
            href="/projets"
            className="inline-flex items-center gap-2 typography-body-sm font-bold text-mute-light transition-all duration-200 hover:text-green hover:gap-3 mb-6"
          >
            <ArrowLeft size={16} />
            Retour aux projets
          </Link>
        </section>

        {/* 50/50 Grid */}
        <section className="mx-auto max-w-7xl px-4">
          <div className="grid gap-10 lg:grid-cols-2">

            {/* LEFT — Image gallery */}
            <div
              className="space-y-4"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border border-hairline-light aspect-[4/3] bg-surface-soft">
                {allImages.length > 0 ? (
                  allImages.map((img, i) => (
                    <img loading="lazy"
                      key={i}
                      src={img.url}
                      alt={img.alt || project.title}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                        i === activeIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <Hammer size={64} className="text-ink/10" />
                  </div>
                )}

                {/* Counter badge */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {activeIndex + 1} / {allImages.length}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                        i === activeIndex
                          ? "border-green ring-1 ring-green/30"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt || `${project.title} - ${i + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — Project info */}
            <div className="space-y-8 lg:pt-0 pt-4">
              {/* Status + Category */}
              <div className="flex flex-wrap items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full ${status.bg} px-3 py-1 text-xs font-bold ${status.text} uppercase tracking-wider`}>
                  {status.icon} {status.label}
                </span>
                {project.category && (
                  <span className="rounded-full bg-green/10 px-3 py-1 text-xs font-bold text-green uppercase tracking-wider">
                    {categoryLabels[project.category] || project.category}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="typography-display-lg text-ink">
                {project.title}
              </h1>

              {/* Location */}
              {project.location && (
                <div className="flex items-center gap-2 text-mute-light typography-body-md">
                  <MapPin size={18} className="text-green" />
                  <span>{project.location}</span>
                </div>
              )}

              {/* Divider */}
              <div className="border-t border-hairline-light" />

              {/* Excerpt */}
              {project.excerpt && (
                <p className="typography-body-lg text-body-light leading-relaxed italic">
                  {project.excerpt}
                </p>
              )}

              {/* Description */}
              {project.description && (
                <div>
                  <h2 className="typography-heading-lg text-ink mb-3 border-l-4 border-green pl-4">
                    Description
                  </h2>
                  <div className="typography-body-md text-body-light leading-relaxed whitespace-pre-line">
                    {project.description}
                  </div>
                </div>
              )}

              {/* Progress */}
              {project.status === "ongoing" && project.progress != null && (
                <div>
                  <h2 className="typography-heading-lg text-ink mb-3 border-l-4 border-green pl-4">
                    Avancement
                  </h2>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-surface-soft rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green rounded-full transition-all duration-700"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="typography-heading-md text-green font-bold shrink-0">
                      {project.progress}%
                    </span>
                  </div>
                </div>
              )}

              {/* Divider */}
              <div className="border-t border-hairline-light" />

              {/* Metadata grid */}
              <div className="grid grid-cols-2 gap-5">
                {/* Status */}
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                    {status.icon}
                  </div>
                  <div>
                    <p className="text-xs text-mute-light uppercase tracking-wider">Statut</p>
                    <p className="typography-body-sm font-medium text-ink">{status.label}</p>
                  </div>
                </div>

                {/* Contractor */}
                {project.contractor && (
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                      <Building2 size={16} className="text-green" />
                    </div>
                    <div>
                      <p className="text-xs text-mute-light uppercase tracking-wider">Entreprise</p>
                      <p className="typography-body-sm font-medium text-ink">{project.contractor}</p>
                    </div>
                  </div>
                )}

                {/* Timeline */}
                {(project.startDate || project.endDate) && (
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                      <Calendar size={16} className="text-green" />
                    </div>
                    <div>
                      <p className="text-xs text-mute-light uppercase tracking-wider">Durée</p>
                      <p className="typography-body-sm font-medium text-ink">
                        {formatDate(project.startDate)} — {formatDate(project.endDate) || "En cours"}
                      </p>
                    </div>
                  </div>
                )}

                {/* Location */}
                {project.location && (
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-green" />
                    </div>
                    <div>
                      <p className="text-xs text-mute-light uppercase tracking-wider">Localisation</p>
                      <p className="typography-body-sm font-medium text-ink">{project.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related projects */}
        {related.length > 0 && (
          <section className="mt-24 bg-surface-soft">
            <div className="section-spacing">
              <div className="content-container">
                <div className="text-center mb-12">
                  <h2 className="typography-heading-xl text-ink mb-3">
                    Projets similaires
                  </h2>
                  <div className="flex justify-center gap-2 mb-4">
                    <div className="w-12 h-0.5 bg-green rounded-full" />
                    <div className="w-3 h-0.5 bg-green/50 rounded-full" />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {related.map((rp) => (
                    <RelatedCard key={rp._id} project={rp} />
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

function RelatedCard({ project }: { project: RelatedProject }) {
  const st = statusConfig[project.status || "ongoing"];

  const content = (
    <div className="group rounded-2xl bg-white border border-hairline-light overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-1 h-full">
      <div className="relative h-40 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-surface-soft">
            <Hammer size={32} className="text-ink/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center rounded-full ${st.bg} px-2 py-0.5 text-[10px] font-bold ${st.text} uppercase tracking-wider`}>
            {st.label}
          </span>
        </div>
      </div>
      <div className="p-5">
        {project.location && (
          <p className="text-xs text-green font-semibold mb-1">{project.location}</p>
        )}
        <h3 className="typography-body-md font-medium text-ink leading-snug line-clamp-2">
          {project.title}
        </h3>
        {project.progress != null && project.status === "ongoing" && (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-surface-soft rounded-full overflow-hidden">
              <div
                className="h-full bg-green rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <span className="text-[10px] font-bold text-green">{project.progress}%</span>
          </div>
        )}
      </div>
    </div>
  );

  if (project.slug?.current) {
    return (
      <Link href={`/projets/${project.slug.current}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
