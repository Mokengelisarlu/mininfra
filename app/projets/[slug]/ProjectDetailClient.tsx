"use client";

import React, { useState } from "react";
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
  ArrowRight,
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
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Hero image */}
        <section className="relative bg-canvas-green overflow-hidden">
          <div className="relative h-[50vh] min-h-[400px] max-h-[600px]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-surface-green-card">
                <Hammer size={80} className="text-on-dark/20" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
              <div className="mx-auto max-w-5xl">
                <Link
                  href="/projets"
                  className="inline-flex items-center gap-2 typography-body-sm font-bold text-on-dark/70 transition-all duration-200 hover:text-green hover:gap-3 mb-6"
                >
                  <ArrowLeft size={16} />
                  Retour aux projets
                </Link>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full ${status.bg} px-3 py-1 text-xs font-bold ${status.text} uppercase tracking-wider`}>
                    {status.icon} {status.label}
                  </span>
                  {project.category && (
                    <span className="rounded-full bg-green/20 px-3 py-1 text-xs font-bold text-green uppercase tracking-wider">
                      {categoryLabels[project.category] || project.category}
                    </span>
                  )}
                </div>

                <h1 className="typography-display-lg text-on-dark mb-4">
                  {project.title}
                </h1>

                {project.location && (
                  <div className="flex items-center gap-2 text-on-dark/70 typography-body-md">
                    <MapPin size={18} className="text-green" />
                    <span>{project.location}</span>
                  </div>
                )}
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
              {project.excerpt && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <p className="typography-body-lg text-ink leading-relaxed italic">
                    {project.excerpt}
                  </p>
                </div>
              )}

              {/* Description */}
              {project.description && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <h2 className="typography-heading-lg text-ink mb-4 border-l-4 border-green pl-4">
                    Description du projet
                  </h2>
                  <div className="typography-body-md text-body-light leading-relaxed whitespace-pre-line">
                    {project.description}
                  </div>
                </div>
              )}

              {/* Progress bar for ongoing */}
              {project.status === "ongoing" && project.progress != null && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <h2 className="typography-heading-lg text-ink mb-4 border-l-4 border-green pl-4">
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

              {/* Gallery */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="rounded-2xl bg-white p-8 shadow-md border border-hairline-light">
                  <h2 className="typography-heading-lg text-ink mb-6 border-l-4 border-green pl-4">
                    Galerie photos
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {project.gallery.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedGalleryImage(i)}
                        className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer"
                      >
                        <img
                          src={img.url}
                          alt={img.alt || `${project.title} - Photo ${i + 1}`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      </button>
                    ))}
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

                  {/* Progress */}
                  {project.status === "ongoing" && project.progress != null && (
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                        <Construction size={16} className="text-green" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-mute-light uppercase tracking-wider mb-1">Avancement</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-surface-soft rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green rounded-full"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-green">{project.progress}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related projects */}
        {related.length > 0 && (
          <section className="bg-canvas-green">
            <div className="section-spacing">
              <div className="content-container">
                <div className="text-center mb-12">
                  <h2 className="typography-heading-xl text-on-dark mb-3">
                    Projets similaires
                  </h2>
                  <div className="flex justify-center gap-2 mb-4">
                    <div className="w-12 h-0.5 bg-green rounded-full" />
                    <div className="w-3 h-0.5 bg-green/50 rounded-full" />
                  </div>
                  <p className="max-w-2xl mx-auto typography-body-sm text-on-dark/60">
                    Découvrez d&apos;autres projets du ministère
                  </p>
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

      {/* Lightbox */}
      {selectedGalleryImage !== null && project.gallery && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryImage(null)}
        >
          <button
            onClick={() => setSelectedGalleryImage(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={project.gallery[selectedGalleryImage].url}
            alt={project.gallery[selectedGalleryImage].alt || project.title}
            className="max-h-[85vh] max-w-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          {project.gallery.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedGalleryImage((prev) =>
                    prev === 0 ? project.gallery!.length - 1 : prev! - 1
                  );
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ArrowLeft size={22} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedGalleryImage((prev) =>
                    prev === project.gallery!.length - 1 ? 0 : prev! + 1
                  );
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ArrowRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function RelatedCard({ project }: { project: RelatedProject }) {
  const st = statusConfig[project.status || "ongoing"];

  const content = (
    <div className="group rounded-2xl bg-surface-green-card border border-on-dark/10 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-1 h-full">
      <div className="relative h-40 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-surface-green-card">
            <Hammer size={32} className="text-on-dark/20" />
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
        <h3 className="typography-body-md font-medium text-on-dark leading-snug line-clamp-2">
          {project.title}
        </h3>
        {project.progress != null && project.status === "ongoing" && (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-on-dark/10 rounded-full overflow-hidden">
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
