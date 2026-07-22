"use client";

import React, { useRef, useState, useEffect } from "react";
import { Footer } from "@/app/components";
import { Calendar } from "lucide-react";

interface Minister {
  _id: string;
  name: string;
  title?: string;
  period?: string;
  image?: string;
  isCurrent?: boolean;
  bio?: unknown;
}

interface Props {
  ministers: Minister[];
}

export default function MinistrePageClient({ ministers }: Props) {
  const currentMinister = ministers.find((m) => m.isCurrent);
  const formerMinisters = ministers.filter((m) => !m.isCurrent);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main>
        {/* Profile Hero */}
        <section className="relative overflow-hidden bg-drc-blue/10 pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-drc-blue/10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/40 skew-x-12 transform origin-top-right" />
          <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-drc-blue/20 rounded-full blur-3xl opacity-30" />

          <div className="relative z-10 mx-auto max-w-6xl px-4">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
              <div className="relative shrink-0">
                <div className="relative h-[400px] w-[320px] md:h-[500px] md:w-[400px] overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                  <img
                    src={currentMinister?.image || "/images/MinistreOfficiel.jpg"}
                    alt={currentMinister?.name || "Portrait du Ministre"}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute -bottom-1 -left-1 h-32 w-4 bg-drc-blue shadow-lg shadow-drc-blue/20" />
                </div>
              </div>

              <div className="max-w-2xl text-center lg:text-left">
                <span className="inline-block rounded-full bg-drc-blue px-4 py-1 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-drc-blue/20 mb-6">
                  Le Ministre Provincial
                </span>
                <h1 className="text-4xl font-black text-gray-900 md:text-6xl mb-4 font-title">
                  {currentMinister?.name?.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="text-drc-blue">{currentMinister?.name?.split(" ").pop()}</span>
                </h1>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-gray-500 mb-8">
                  <Calendar size={18} />
                  <span className="text-sm font-medium">{currentMinister?.period ? `En fonction depuis ${currentMinister.period}` : "En fonction depuis Mars 2026"}</span>
                </div>
                <div className="space-y-6 text-base leading-relaxed text-gray-700">
                  <p>
                    Diplômé en économie, option gestion financière, de l&apos;Université de Lubumbashi, il possède une solide expérience dans l&apos;administration publique provinciale, notamment dans les secteurs de l&apos;habitat, de l&apos;environnement et du développement territorial.
                  </p>
                  <p>
                    Fort de plusieurs années d&apos;expérience institutionnelle, il œuvre pour la modernisation des infrastructures, l&apos;amélioration de la mobilité urbaine, une meilleure organisation de l&apos;espace et une gestion foncière transparente au service des populations du Haut-Katanga.
                  </p>
                  <p>
                    Engagé dans la vie communautaire et politique, il place son action sous le signe de la loyauté, de la patience et du développement durable de la province.
                  </p>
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
    <section ref={sectionRef} className="relative py-28 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-drc-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block rounded-full bg-drc-blue/10 px-5 py-1.5 text-xs font-bold uppercase tracking-widest text-drc-blue mb-5">
            Héritage & continuité
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-5">
            Anciens <span className="text-drc-blue">Ministres</span>
          </h2>
          <div className="flex justify-center gap-2 mb-6">
            <div className="w-16 h-1 bg-drc-blue rounded-full" />
            <div className="w-4 h-1 bg-drc-blue rounded-full" />
          </div>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed">
            Les femmes et les hommes qui ont marqué l&apos;évolution du Ministère des Infrastructures
            du Haut-Katanga à travers leur engagement et leur leadership.
          </p>
        </div>

        <div className="hidden lg:block">
          <div className="relative">
            <div className="grid grid-cols-4 gap-6 mb-8">
              {ministers.map((_, i) => (
                <div key={i} className="flex justify-center">
                  <div
                    className={`relative z-10 w-[18px] h-[18px] rounded-full border-4 transition-all duration-500 ${
                      progress > (i + 1) * 0.18
                        ? "bg-drc-blue border-drc-blue shadow-lg shadow-drc-blue/30"
                        : "bg-white border-gray-300"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="absolute top-[9px] left-[60px] right-[60px] h-0.5 bg-gray-200 rounded-full" />
            <div
              className="absolute top-[9px] left-[60px] h-0.5 bg-drc-blue rounded-full transition-all duration-300"
              style={{ width: `${40 + progress * 52}%` }}
            />
            <div className="grid grid-cols-4 gap-6">
              {ministers.map((m, i) => (
                <TimelineCard
                  key={m._id}
                  minister={m}
                  index={i}
                  inView={inView}
                  isActive={activeIndex === i}
                  onHover={() => setActiveIndex(i)}
                  onLeave={() => setActiveIndex(null)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="hidden md:block lg:hidden">
          <div className="relative">
            <div className="grid grid-cols-2 gap-8 mb-8">
              {ministers.map((_, i) => (
                <div key={i} className="flex justify-center">
                  <div
                    className={`relative z-10 w-[18px] h-[18px] rounded-full border-4 transition-all duration-500 ${
                      progress > (i + 1) * 0.18
                        ? "bg-drc-blue border-drc-blue shadow-lg shadow-drc-blue/30"
                        : "bg-white border-gray-300"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="absolute top-[9px] left-[60px] right-[60px] h-0.5 bg-gray-200 rounded-full" />
            <div
              className="absolute top-[9px] left-[60px] h-0.5 bg-drc-blue rounded-full transition-all duration-300"
              style={{ width: `${40 + progress * 52}%` }}
            />
            <div className="grid grid-cols-2 gap-8">
              {ministers.map((m, i) => (
                <TimelineCard
                  key={m._id}
                  minister={m}
                  index={i}
                  inView={inView}
                  isActive={activeIndex === i}
                  onHover={() => setActiveIndex(i)}
                  onLeave={() => setActiveIndex(null)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="md:hidden">
          <div className="relative">
            <div className="absolute top-0 left-[29px] h-full w-0.5 bg-gray-200 rounded-full" />
            <div
              className="absolute top-0 left-[29px] w-0.5 bg-drc-blue rounded-full transition-all duration-300"
              style={{ height: `${progress * 100}%` }}
            />
            <div className="space-y-12">
              {ministers.map((m, i) => (
                <VerticalTimelineCard
                  key={m._id}
                  minister={m}
                  index={i}
                  inView={inView}
                  progress={progress}
                />
              ))}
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
  inView,
  isActive,
  onHover,
  onLeave,
}: {
  minister: Minister;
  index: number;
  inView: boolean;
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
        className={`rounded-2xl bg-white p-6 text-center border transition-all duration-300 ${
          isActive
            ? "border-drc-blue/30 shadow-xl shadow-drc-blue/10 -translate-y-1"
            : "border-gray-100 shadow-lg shadow-gray-200/50"
        }`}
      >
        <div
          className={`mx-auto mb-4 h-28 w-28 rounded-full overflow-hidden transition-transform duration-300 ${
            isActive ? "scale-110" : ""
          } shadow-lg ring-2 ring-gray-100`}
        >
          <img
            src={minister.image}
            alt={minister.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-drc-blue/60 mb-1">
          {minister.title}
        </p>
        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2">
          {minister.name}
        </h3>
        <div className="inline-flex items-center gap-1.5 text-sm text-gray-400 font-medium">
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
  inView,
  progress,
}: {
  minister: Minister;
  index: number;
  inView: boolean;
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
            ? "bg-drc-blue border-drc-blue shadow-lg shadow-drc-blue/30"
            : "bg-white border-gray-300"
        }`}
      />

      <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-lg shadow-gray-200/50">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 shrink-0 rounded-full overflow-hidden shadow-md ring-2 ring-gray-100">
            <img
              src={minister.image}
              alt={minister.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-drc-blue/60 mb-0.5">
              {minister.title}
            </p>
            <h3 className="text-base font-bold text-gray-900">{minister.name}</h3>
            <div className="flex items-center gap-1.5 text-sm text-gray-400 font-medium mt-0.5">
              <Calendar size={12} />
              {minister.period}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
