"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  _id: string;
  name?: string;
  description?: string;
  locality?: string;
  image?: string;
}

interface Props {
  projects?: Project[];
}

const defaultProjects: Project[] = [
  { _id: "1", image: "/images/Gallery/gallery-01.jpg", locality: "Kasenga", description: "Réhabilitation du pont reliant la RDC à la Zambie" },
  { _id: "2", image: "/images/Gallery/gallery-02.jpg", locality: "Lubumbashi", description: "Réhabilitation du Boulevard M'Siri" },
  { _id: "3", image: "/images/Gallery/gallery-03.jpg", locality: "Likasi", description: "Construction d'un nouveau pont routier" },
  { _id: "4", image: "/images/Gallery/gallery-04.jpg", locality: "Kasumbalesa", description: "Modernisation des infrastructures frontalières" },
  { _id: "5", image: "/images/Gallery/gallery-05.jpg", locality: "Kolwezi", description: "Aménagement des voiries urbaines" },
  { _id: "6", image: "/images/Gallery/gallery-06.jpg", locality: "Lubumbashi", description: "Construction de l'échangeur de la R474" },
  { _id: "7", image: "/images/Gallery/gallery-07.jpg", locality: "Kipushi", description: "Réhabilitation de la route minière" },
  { _id: "8", image: "/images/Gallery/gallery-08.jpg", locality: "Haut-Katanga", description: "Programme de désenclavement territorial" },
  { _id: "9", image: "/images/Gallery/gallery-09.jpg", locality: "Mwadingusha", description: "Réhabilitation de la centrale hydroélectrique" },
  { _id: "10", image: "/images/Gallery/gallery-10.jpg", locality: "Sakania", description: "Modernisation du poste frontière" },
  { _id: "11", image: "/images/Gallery/gallery-11.jpg", locality: "Pweto", description: "Construction de la route Pweto-Kasenga" },
  { _id: "12", image: "/images/Gallery/gallery-12.jpg", locality: "Mokambo", description: "Aménagement des infrastructures douanières" },
  { _id: "13", image: "/images/Gallery/gallery-13.jpg", locality: "Kambove", description: "Sécurisation et éclairage public" },
  { _id: "14", image: "/images/Gallery/gallery-14.jpg", locality: "Lubumbashi", description: "Construction de la rocade urbaine" },
  { _id: "15", image: "/images/Gallery/gallery-15.jpg", locality: "Kamina", description: "Réhabilitation du réseau ferroviaire" },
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
    <section id="notre-bilan" className="bg-gradient-to-br from-green-100 via-green-50 to-green-200 py-20 md:py-28 lg:py-32 px-4 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
          <div className="lg:w-1/3 space-y-6">
            <span className="inline-block rounded-full bg-drc-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-drc-blue">
              Notre Bilan
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-[3.5rem] leading-[1.1] font-title tracking-tight">
              Réalisations <br className="hidden lg:block" /> et Projets 2026
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Des réalisations qui transforment le Haut-Katanga
            </p>
            <div className="flex gap-3 pt-4">
              <button
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 hover:bg-drc-blue hover:text-white hover:border-drc-blue hover:shadow-lg hover:shadow-drc-blue/20 active:scale-90"
                aria-label="Projets précédents"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 hover:bg-drc-blue hover:text-white hover:border-drc-blue hover:shadow-lg hover:shadow-drc-blue/20 active:scale-90"
                aria-label="Projets suivants"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          <div className="lg:w-2/3 w-full">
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
                  <div
                    key={i}
                    className="w-[80vw] sm:w-[45vw] md:w-[47%] lg:w-[48%] shrink-0 snap-start"
                  >
                    <div className="group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 h-full">
                      <div className="p-2">
                        <div className="relative h-[220px] md:h-[260px] lg:h-[280px] overflow-hidden rounded-xl">
                          <img
                            src={p.image}
                            alt={`${p.locality} — ${p.description}`}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      </div>
                      <div className="px-4 pb-5 pt-1">
                        <p className="text-gray-800 font-medium leading-snug line-clamp-2 text-sm md:text-[15px]">
                          <span className="text-drc-blue font-semibold">{p.locality}</span>
                          {" — "}{p.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
