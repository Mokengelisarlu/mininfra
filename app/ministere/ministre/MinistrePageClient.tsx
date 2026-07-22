"use client";

import React, { useRef, useState, useEffect } from "react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { Footer } from "@/app/components";
import { Calendar } from "lucide-react";

interface Minister {
  _id: string;
  name: string;
  title?: string;
  period?: string;
  image?: string;
  isCurrent?: boolean;
  bio?: PortableTextBlock[];
}

interface Props {
  ministers: Minister[];
}

export default function MinistrePageClient({ ministers }: Props) {
  const currentMinister = ministers.find((m) => m.isCurrent);
  const formerMinisters = ministers.filter((m) => !m.isCurrent);

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main>
        {/* Profile Hero — white canvas band */}
        <section className="relative overflow-hidden bg-canvas-light">
          <div className="section-spacing">
            <div className="content-container">
              <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
                {/* Portrait */}
                <div className="relative shrink-0">
                  <div className="relative h-[400px] w-[320px] md:h-[500px] md:w-[400px] overflow-hidden rounded-[8px]">
                    <img
                      src={currentMinister?.image || "/images/MinistreOfficiel.jpg"}
                      alt={currentMinister?.name || "Portrait du Ministre"}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div className="max-w-[520px] text-center lg:text-left">
                  <span className="inline-block rounded-full bg-green px-5 py-1 typography-caption-sm uppercase tracking-widest text-on-green mb-6">
                    Le Ministre Provincial
                  </span>
                  <h1 className="typography-display-lg text-ink mb-4">
                    {currentMinister?.name?.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="text-green">{currentMinister?.name?.split(" ").pop()}</span>
                  </h1>
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-8">
                    <Calendar size={18} className="text-mute-light" />
                    <span className="typography-body-sm text-mute-light">
                      {currentMinister?.period || "En fonction depuis Mars 2026"}
                    </span>
                  </div>
                  {currentMinister?.bio && currentMinister.bio.length > 0 ? (
                    <div className="typography-body-md text-body-light space-y-4">
                      <PortableText value={currentMinister.bio} />
                    </div>
                  ) : (
                    <div className="typography-body-md text-body-light space-y-4">
                      <p>Diplômé en économie, option gestion financière, de l&apos;Université de Lubumbashi.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <AnciensMinistres ministers={formerMinisters} />
      </main>

      <Footer />
    </div>
  );
}

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

function AnciensMinistres({ ministers }: { ministers: Minister[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<HTMLElement | null>, 0.1);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const animate = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      setProgress(p);
      if (p < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-canvas-green">
      <div className="section-spacing">
        <div className="content-container">
          {/* Section header */}
          <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="inline-block rounded-full bg-on-dark/10 px-5 py-1 typography-caption-sm font-bold uppercase tracking-widest text-on-dark/80 mb-5">
              Héritage &amp; continuité
            </span>
            <h2 className="typography-display-lg text-on-dark mb-5">
              Anciens <span className="text-on-dark/80">Ministres</span>
            </h2>
            <div className="flex justify-center gap-2 mb-6">
              <div className="w-16 h-1 bg-on-dark/40 rounded-full" />
              <div className="w-4 h-1 bg-on-dark/40 rounded-full" />
            </div>
            <p className="max-w-2xl mx-auto typography-body-md text-on-dark/70 leading-relaxed">
              Les femmes et les hommes qui ont marqué l&apos;évolution du Ministère des Infrastructures
              du Haut-Katanga à travers leur engagement et leur leadership.
            </p>
          </div>

          {/* Desktop: 4-column grid */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="grid grid-cols-4 gap-6 mb-8">
                {ministers.map((_, i) => (
                  <div key={i} className="flex justify-center">
                    <div
                      className={`relative z-10 w-[18px] h-[18px] rounded-full border-4 transition-all duration-500 ${
                        progress > (i + 1) * 0.18
                          ? "bg-on-dark border-on-dark shadow-lg shadow-black/30"
                          : "bg-canvas-green border-on-dark/20"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="absolute top-[9px] left-[60px] right-[60px] h-0.5 bg-on-dark/20 rounded-full" />
              <div
                className="absolute top-[9px] left-[60px] h-0.5 bg-on-dark/60 rounded-full transition-all duration-300"
                style={{ width: `${40 + progress * 52}%` }}
              />
              <div className="grid grid-cols-4 gap-6">
                {ministers.map((m, i) => (
                  <TimelineCard
                    key={m._id}
                    minister={m}
                    index={i}
                    isActive={activeIndex === i}
                    onHover={() => setActiveIndex(i)}
                    onLeave={() => setActiveIndex(null)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Tablet: 2-column grid */}
          <div className="hidden md:block lg:hidden">
            <div className="relative">
              <div className="grid grid-cols-2 gap-8 mb-8">
                {ministers.map((_, i) => (
                  <div key={i} className="flex justify-center">
                    <div
                      className={`relative z-10 w-[18px] h-[18px] rounded-full border-4 transition-all duration-500 ${
                        progress > (i + 1) * 0.18
                          ? "bg-on-dark border-on-dark shadow-lg shadow-black/30"
                          : "bg-canvas-green border-on-dark/20"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="absolute top-[9px] left-[60px] right-[60px] h-0.5 bg-on-dark/20 rounded-full" />
              <div
                className="absolute top-[9px] left-[60px] h-0.5 bg-on-dark/60 rounded-full transition-all duration-300"
                style={{ width: `${40 + progress * 52}%` }}
              />
              <div className="grid grid-cols-2 gap-8">
                {ministers.map((m, i) => (
                  <TimelineCard
                    key={m._id}
                    minister={m}
                    index={i}
                    isActive={activeIndex === i}
                    onHover={() => setActiveIndex(i)}
                    onLeave={() => setActiveIndex(null)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden">
            <div className="relative">
              <div className="absolute top-0 left-[29px] h-full w-0.5 bg-on-dark/20 rounded-full" />
              <div
                className="absolute top-0 left-[29px] w-0.5 bg-on-dark/60 rounded-full transition-all duration-300"
                style={{ height: `${progress * 100}%` }}
              />
              <div className="space-y-12">
                {ministers.map((m, i) => (
                  <VerticalTimelineCard
                    key={m._id}
                    minister={m}
                    index={i}
                    progress={progress}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  minister,
  index,
  isActive,
  onHover,
  onLeave,
}: {
  minister: Minister;
  index: number;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef as React.RefObject<HTMLElement | null>, 0.3);
  const delay = index * 150;

  return (
    <div
      ref={cardRef}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`relative transition-all duration-500 ${
        cardInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className={`rounded-[8px] bg-surface-green-card p-6 text-center transition-all duration-300 ${
          isActive
            ? "ring-2 ring-on-dark/30 -translate-y-1"
            : ""
        }`}
      >
        <div
          className={`mx-auto mb-4 h-28 w-28 rounded-full overflow-hidden transition-transform duration-300 ${
            isActive ? "scale-110" : ""
          }`}
        >
          <img
            src={minister.image}
            alt={minister.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="typography-caption-sm font-bold uppercase tracking-widest text-on-dark/50 mb-1">
          {minister.title}
        </p>
        <h3 className="typography-heading-md text-on-dark leading-tight mb-2">
          {minister.name}
        </h3>
        <div className="inline-flex items-center gap-1.5 typography-body-sm text-on-dark/50">
          <Calendar size={13} />
          {minister.period}
        </div>
      </div>
    </div>
  );
}

function VerticalTimelineCard({
  minister,
  index,
  progress,
}: {
  minister: Minister;
  index: number;
  progress: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef as React.RefObject<HTMLElement | null>, 0.2);
  const delay = index * 150;

  return (
    <div
      ref={cardRef}
      className={`relative pl-16 transition-all duration-700 ${
        cardInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className={`absolute left-[21px] top-8 w-[16px] h-[16px] rounded-full border-4 transition-all duration-500 ${
          progress > (index + 1) * 0.18
            ? "bg-on-dark border-on-dark shadow-lg shadow-black/30"
            : "bg-canvas-green border-on-dark/20"
        }`}
      />

      <div className="rounded-[8px] bg-surface-green-card p-6">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 shrink-0 rounded-full overflow-hidden">
            <img
              src={minister.image}
              alt={minister.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="typography-caption-sm font-bold uppercase tracking-widest text-on-dark/50 mb-0.5">
              {minister.title}
            </p>
            <h3 className="typography-body-md font-medium text-on-dark">{minister.name}</h3>
            <div className="flex items-center gap-1.5 typography-caption-sm text-on-dark/50 mt-0.5">
              <Calendar size={12} />
              {minister.period}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
