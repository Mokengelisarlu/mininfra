"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

interface Project {
  _id: string;
  name?: string;
  title?: string;
  excerpt?: string;
  description?: string;
  locality?: string;
  location?: string;
  image?: string;
  slug?: { current: string };
  status?: string;
  progress?: number;
}

interface Props {
  projects?: Project[];
}

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  ongoing: { label: "En cours", bg: "bg-amber-500", text: "text-white" },
  completed: { label: "Terminé", bg: "bg-green", text: "text-on-green" },
  planned: { label: "Planifié", bg: "bg-on-dark/30", text: "text-on-dark" },
};

const defaultProjects: Project[] = [
  { _id: "1", image: "/images/Gallery/gallery-01.jpg", locality: "Kasenga", description: "Réhabilitation du pont reliant la RDC à la Zambie", status: "completed" },
  { _id: "2", image: "/images/Gallery/gallery-02.jpg", locality: "Lubumbashi", description: "Réhabilitation du Boulevard M'Siri", status: "ongoing", progress: 65 },
  { _id: "3", image: "/images/Gallery/gallery-03.jpg", locality: "Likasi", description: "Construction d'un nouveau pont routier", status: "ongoing", progress: 40 },
  { _id: "4", image: "/images/Gallery/gallery-04.jpg", locality: "Kasumbalesa", description: "Modernisation des infrastructures frontalières", status: "planned" },
  { _id: "5", image: "/images/Gallery/gallery-05.jpg", locality: "Kolwezi", description: "Aménagement des voiries urbaines", status: "ongoing", progress: 80 },
  { _id: "6", image: "/images/Gallery/gallery-06.jpg", locality: "Lubumbashi", description: "Construction de l'échangeur de la R474", status: "completed" },
  { _id: "7", image: "/images/Gallery/gallery-07.jpg", locality: "Kipushi", description: "Réhabilitation de la route minière", status: "ongoing", progress: 55 },
  { _id: "8", image: "/images/Gallery/gallery-08.jpg", locality: "Haut-Katanga", description: "Programme de désenclavement territorial", status: "planned" },
  { _id: "9", image: "/images/Gallery/gallery-09.jpg", locality: "Mwadingusha", description: "Réhabilitation de la centrale hydroélectrique", status: "ongoing", progress: 30 },
  { _id: "10", image: "/images/Gallery/gallery-10.jpg", locality: "Sakania", description: "Modernisation du poste frontière", status: "completed" },
  { _id: "11", image: "/images/Gallery/gallery-11.jpg", locality: "Pweto", description: "Construction de la route Pweto-Kasenga", status: "ongoing", progress: 20 },
  { _id: "12", image: "/images/Gallery/gallery-12.jpg", locality: "Mokambo", description: "Aménagement des infrastructures douanières", status: "planned" },
  { _id: "13", image: "/images/Gallery/gallery-13.jpg", locality: "Kambove", description: "Sécurisation et éclairage public", status: "completed" },
  { _id: "14", image: "/images/Gallery/gallery-14.jpg", locality: "Lubumbashi", description: "Construction de la rocade urbaine", status: "ongoing", progress: 45 },
  { _id: "15", image: "/images/Gallery/gallery-15.jpg", locality: "Kamina", description: "Réhabilitation du réseau ferroviaire", status: "planned" },
];

export default function RealisationsProjets({ projects }: Props) {
  const projectList = projects?.length ? projects : defaultProjects;
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isScrolling = useRef(false);
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const items = [...projectList, ...projectList];
  const half = projectList.length;

  const loopReset = useCallback(() => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth } = sliderRef.current;
    const halfW = scrollWidth / 2;
    if (scrollLeft >= halfW) {
      sliderRef.current.scrollLeft = scrollLeft - halfW;
    } else if (scrollLeft <= 0) {
      sliderRef.current.scrollLeft = halfW;
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!sliderRef.current || isScrolling.current) return;
      isScrolling.current = true;
      const card = sliderRef.current.children[0] as HTMLElement | null;
      const cardW = card?.offsetWidth ?? 300;
      const distance = (cardW + 24) * dir;
      sliderRef.current.scrollBy({ left: distance, behavior: "smooth" });
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
      resetTimeout.current = setTimeout(() => {
        isScrolling.current = false;
        loopReset();
      }, 450);
    },
    [loopReset]
  );

  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  useEffect(() => {
    if (isHovered) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [isHovered, next]);

  const tX = useRef(0);
  const tY = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    tX.current = e.touches[0].clientX;
    tY.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = tX.current - e.changedTouches[0].clientX;
    const dy = tY.current - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      dx > 0 ? next() : prev();
    }
  };

  return (
    <section id="notre-bilan" className="bg-canvas-green py-20 md:py-28 lg:py-32 px-4 overflow-hidden snap-start">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
          <div className="lg:w-1/3 space-y-6">
            <ScrollReveal delay={0}>
              <span className="inline-block rounded-full bg-green/10 px-4 py-1.5 typography-caption-sm font-bold uppercase tracking-widest text-green">
                Notre Bilan
              </span>
              <h2 className="typography-display-lg text-on-dark leading-[1.1]">
                Réalisations <br className="hidden lg:block" /> et Projets 2026
              </h2>
              <p className="typography-body-md text-body-dark">
                Des réalisations qui transforment le Haut-Katanga
              </p>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={prev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline-dark text-on-dark-mute transition-all duration-300 hover:bg-green hover:text-on-dark hover:border-green active:scale-90"
                  aria-label="Projets précédents"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={next}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline-dark text-on-dark-mute transition-all duration-300 hover:bg-green hover:text-on-dark hover:border-green active:scale-90"
                  aria-label="Projets suivants"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:w-2/3 w-full">
            <ScrollReveal delay={200}>
              <div
                className="overflow-hidden rounded-xl"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
              <div
                ref={sliderRef}
                className="flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {items.map((p, i) => (
                  <SliderCard key={i} project={p} />
                ))}
              </div>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SliderCard({ project }: { project: Project }) {
  const st = statusConfig[project.status || "ongoing"];

  const content = (
    <div className="group cursor-pointer rounded-2xl overflow-hidden bg-surface-dark-card hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 h-full">
      <div className="p-2">
        <div className="relative h-[220px] md:h-[260px] lg:h-[280px] overflow-hidden rounded-xl">
          <img
            src={project.image}
            alt={`${project.locality || project.location} — ${project.excerpt || project.description || project.title}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Status badge */}
          <div className="absolute top-3 right-3 z-10">
            <span className={`inline-flex items-center rounded-full ${st.bg} px-2.5 py-1 text-[10px] font-bold ${st.text} uppercase tracking-wider shadow-md`}>
              {st.label}
            </span>
          </div>
          {/* Progress bar for ongoing */}
          {project.status === "ongoing" && project.progress != null && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30 z-10">
              <div
                className="h-full bg-green transition-all duration-500"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
      <div className="px-4 pb-5 pt-1">
        <p className="text-on-dark font-medium leading-snug line-clamp-2 text-sm md:text-[15px]">
          <span className="text-green font-semibold">{project.locality || project.location}</span>
          {" — "}{project.excerpt || project.description || project.title}
        </p>
      </div>
    </div>
  );

  if (project.slug?.current) {
    return (
      <div className="w-[80vw] sm:w-[45vw] md:w-[47%] lg:w-[48%] shrink-0 snap-start">
        <Link href={`/projets/${project.slug.current}`}>
          {content}
        </Link>
      </div>
    );
  }

  return (
    <div className="w-[80vw] sm:w-[45vw] md:w-[47%] lg:w-[48%] shrink-0 snap-start">
      {content}
    </div>
  );
}
