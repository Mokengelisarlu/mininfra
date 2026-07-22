"use client";

import Link from "next/link";

export default function HeroSlider() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden lg:h-[85vh]">

      {/* SINGLE BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy"
          src="/images/hero/hero01.jpg"
          alt="Infrastructure du Haut-Katanga"
          className="h-full w-full object-cover"
        />
      </div>

      {/* DARK GREEN OVERLAY */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0d3b1f]/80 via-[#0d3b1f]/30 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0d3b1f]/70 via-transparent to-transparent" />
      <div className="absolute inset-0 z-[15] bg-[#0d3b1f]/25" />

      {/* CONTENT */}
      <div className="absolute inset-0 z-20 mx-auto flex max-w-7xl flex-col justify-end gap-16 px-4 md:px-8 md:gap-24">

        {/* MINISTRY HEADER */}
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

        {/* HERO TITLE + CTA */}
        <div className="pb-16 md:pb-20 lg:pb-24">
          <h1 className="mx-auto max-w-2xl text-center animate-[fadeInUp_0.8s_ease-out_forwards] font-title text-[1.25rem] font-bold leading-[1.1] tracking-tight text-[#f5f2eb] opacity-0 md:text-[1.75rem] lg:text-[2.5rem]">
            <span className="text-[70%]">«</span> Ensemble, bâtissons le<br />Haut-Katanga de demain <span className="text-[70%]">»</span>
          </h1>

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

      <style>{`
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
