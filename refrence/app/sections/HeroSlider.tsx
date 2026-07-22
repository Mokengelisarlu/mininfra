"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface HeroSlide {
  _id: string;
  title?: string;
  image: string;
  alt?: string;
}

interface Props {
  slides?: HeroSlide[];
}

const defaultSlides: HeroSlide[] = [
  { _id: "1", image: "/images/hero/hero01.jpg", alt: "Pont moderne sur le fleuve" },
  { _id: "2", image: "/images/hero/hero2.jpg", alt: "Nouvelle route asphaltée" },
  { _id: "3", image: "/images/hero/hero3.jpg", alt: "Chantier de construction" },
  { _id: "4", image: "/images/hero/hero-road.jpg", alt: "Infrastructure routière provinciale" },
  { _id: "5", image: "/images/hero/news-road.jpg", alt: "Projet de désenclavement" },
];

export default function HeroSlider({ slides }: Props) {
  const heroSlides = slides?.length ? slides : defaultSlides;
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((p) => (p + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-gray-900 lg:h-[85vh]">

      {/* BACKGROUND IMAGES — Ken Burns slow zoom */}
      {heroSlides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === i ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            loading="lazy"
            className={`h-full w-full object-cover ${
              currentSlide === i ? "animate-[heroZoom_25s_ease-out_forwards]" : ""
            }`}
          />
        </div>
      ))}

      {/* CONSTANT OVERLAY — dark on left for text, transparent on right for landscape */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* THIN OVERLAY — full-width for readability */}
      <div className="absolute inset-0 z-[15] bg-black/20" />

      {/* STATIC OVERLAY — centered layout */}
      <div className="absolute inset-0 z-20 mx-auto flex max-w-7xl flex-col justify-end gap-16 px-4 md:px-8 md:gap-24">

        {/* MINISTRY HEADER — centered */}
        <div className="animate-[fadeIn_1s_ease-out_forwards] pt-24 opacity-0 md:pt-28">
          <Link href="/" className="flex flex-col items-center gap-4 md:gap-5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/90 p-0.5 shadow-sm md:h-20 md:w-20">
              <img
                src="/images/logo-HK.png"
                alt="Logo Haut-Katanga"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col items-center font-title tracking-tight text-white">
              <span className="text-[12px] font-bold uppercase leading-none tracking-[0.15em] text-white/90 md:text-[12px]">
                PROVINCE DU HAUT KATANGA
              </span>
              <span className="mt-1 text-[11px] font-black uppercase leading-none tracking-[0.04em] text-white md:mt-1.5 md:text-[16px]">
                MINISTÈRE DES INFRASTRUCTURES
              </span>
              <span className="mt-1.5 text-[10px] font-medium leading-tight text-white/80 md:mt-2 md:text-[16px]">
                Urbanisme, Habitat, Amenagement du
              </span>
              <span className="text-[10px] font-medium leading-tight text-white/80 md:text-[16px]">
                Territoire & Affaires Foncieres
              </span>
            </div>
          </Link>
        </div>

        {/* HERO CONTENT — title + CTA at bottom */}
        <div className="pb-16 md:pb-20 lg:pb-24">

          {/* TITLE — fade in + upward motion */}
          <h1 className="mx-auto max-w-2xl text-center animate-[fadeInUp_0.8s_ease-out_forwards] font-title text-[1.25rem] font-bold leading-[1.1] tracking-tight text-[#f5f2eb] opacity-0 md:text-[1.75rem] lg:text-[2.5rem]">
            <span className="text-[70%]">«</span> Ensemble, bâtissons le<br />Haut-Katanga de demain <span className="text-[70%]">»</span>
          </h1>

          {/* ACTION BUTTONS — centered */}
          <div className="mt-12 flex items-center justify-center md:mt-14">
            <div className="flex items-center">
              <div className="h-px w-12 bg-white/40" />
              <div className="ml-[-1px] flex h-10 w-10 items-center justify-center rounded-full border border-white/40">
                <div className="h-2 w-2 rounded-sm bg-[#f5f2eb]" />
              </div>
            </div>
            <Link href="#notre-bilan" className="ml-4 text-base font-semibold text-[#f5f2eb] underline decoration-white/40 underline-offset-8 transition-colors hover:text-white hover:decoration-white">
              Réalisations
            </Link>
            <div className="ml-12 text-white/40">
               <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" />
               </svg>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE CONTROLS */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1.5 transition-all ${
              currentSlide === i
                ? "w-8 bg-[#f5f2eb]"
                : "w-4 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1); }
          to { transform: scale(1.04); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
