"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { ArrowLeft, MapPin, CheckCircle2, Construction, ArrowRight, Hammer, CalendarDays } from "lucide-react";

interface Project {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  description?: string;
  category?: string;
  location?: string;
  image?: string;
  status?: "ongoing" | "completed" | "planned";
  progress?: number;
  contractor?: string;
  startDate?: string;
  endDate?: string;
}

interface Props {
  projects: Project[];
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
    icon: <Construction size={12} />,
    bg: "bg-amber-500/10",
    text: "text-amber-700",
  },
  completed: {
    label: "Terminé",
    icon: <CheckCircle2 size={12} />,
    bg: "bg-green/10",
    text: "text-green",
  },
  planned: {
    label: "Planifié",
    icon: <CalendarDays size={12} />,
    bg: "bg-on-dark/10",
    text: "text-mute-light",
  },
};

export default function ProjetsContent({ projects }: Props) {
  const [activeTab, setActiveTab] = useState<"tous" | "ongoing" | "completed" | "planned">("tous");

  const filteredProjects = activeTab === "tous"
    ? projects
    : projects.filter((p) => p.status === activeTab);

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Header */}
        <section className="mx-auto max-w-7xl px-4 pt-20 pb-8">
          <h1 className="typography-display-lg text-ink mb-2">
            Projets et <span className="text-green">Réalisations</span>
          </h1>
          <p className="typography-body-md text-body-light font-medium tracking-wide uppercase">
            MINISTÈRE PROVINCIAL DES ITP
          </p>
        </section>

        {/* Back link */}
        <div className="mx-auto max-w-7xl px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 typography-body-sm font-bold text-green transition-all duration-200 hover:gap-3 hover:text-green-pressed"
          >
            <ArrowLeft size={16} />
            Retour à l&apos;accueil
          </Link>
        </div>

        {/* Filters + Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          {/* Filter pills */}
          <div className="mb-10 flex flex-wrap gap-3 justify-center md:justify-start">
            {(["tous", "ongoing", "completed", "planned"] as const).map((tab) => {
              const isActive = activeTab === tab;
              const labels = { tous: "Tous les projets", ongoing: "En cours", completed: "Terminés", planned: "Planifiés" };
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full typography-body-sm font-bold transition-all ${
                    isActive
                      ? tab === "tous"
                        ? "bg-green text-on-green shadow-md"
                        : tab === "ongoing"
                        ? "bg-amber-500 text-white shadow-md"
                        : tab === "completed"
                        ? "bg-green text-on-green shadow-md"
                        : "bg-ink text-on-dark shadow-md"
                      : "bg-white text-mute-light border border-hairline-light hover:bg-surface-soft"
                  }`}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          {/* Project grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((projet) => (
              <ProjectCard key={projet._id} project={projet} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-hairline-light">
              <p className="text-mute-light">Aucun projet trouvé pour ce critère.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status || "ongoing"];

  return (
    <div className="flex flex-col bg-white rounded-2xl border border-hairline-light shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="h-48 bg-surface-soft relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10" />
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <Hammer size={48} className="text-mute-light/40 group-hover:scale-110 transition-transform duration-500" />
        )}
        {/* Status badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className={`inline-flex items-center gap-1 rounded-full ${status.bg} px-2.5 py-1 text-[10px] font-bold ${status.text} uppercase tracking-wider`}>
            {status.icon} {status.label}
          </span>
        </div>
        {/* Progress bar for ongoing */}
        {project.status === "ongoing" && project.progress != null && (
          <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-black/30">
            <div
              className="h-full bg-green transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Category tag */}
        <div className="flex items-center gap-2 text-xs font-bold text-green uppercase tracking-wider mb-3">
          <span className="bg-green/10 px-2 py-1 rounded-md">
            {categoryLabels[project.category || ""] || project.category}
          </span>
          {project.progress != null && project.status === "ongoing" && (
            <span className="text-mute-light font-normal normal-case">{project.progress}%</span>
          )}
        </div>

        <h3 className="typography-heading-lg text-ink leading-snug mb-3">
          {project.title}
        </h3>

        {project.location && (
          <div className="flex items-center gap-2 text-sm text-mute-light mb-3">
            <MapPin size={14} className="text-mute-light/60" />
            <span>{project.location}</span>
          </div>
        )}

        <p className="text-sm text-body-light leading-relaxed mb-6 flex-grow line-clamp-3">
          {project.excerpt || project.description}
        </p>

        {/* Footer */}
        <div className="pt-4 border-t border-hairline-light mt-auto flex items-center justify-between">
          {project.contractor && (
            <span className="text-xs text-mute-light truncate max-w-[60%]">{project.contractor}</span>
          )}
          {project.slug?.current ? (
            <Link
              href={`/projets/${project.slug.current}`}
              className="text-sm font-bold text-green hover:text-green-pressed flex items-center gap-2 group-hover:gap-3 transition-all ml-auto"
            >
              Voir les détails <ArrowRight size={16} />
            </Link>
          ) : (
            <span className="text-sm font-bold text-mute-light/40 flex items-center gap-2">
              Voir les détails <ArrowRight size={16} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
