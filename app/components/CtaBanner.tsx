"use client";

import ScrollReveal from "./ScrollReveal";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-green py-20 px-4 snap-start">
      <div className="absolute -left-10 -top-10 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
      <ScrollReveal>
        <div className="relative mx-auto max-w-4xl text-center">
          <h3 className="typography-display-md text-on-green">
            Participez au <span className="text-white">développement</span> de votre province
          </h3>
          <p className="mx-auto mt-6 max-w-2xl typography-body-md text-on-green/80">
            Entrepreneurs, entreprises de construction, ingénieurs — rejoignez
            nos appels d&apos;offres et contribuez à bâtir l&apos;avenir du Congo.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-8 py-4 typography-body-sm font-bold text-green transition hover:bg-surface-soft active:scale-95">
              Consulter les appels d&apos;offres
            </button>
            <button className="rounded-full border-2 border-white/20 bg-white/5 px-8 py-4 typography-body-sm font-semibold text-on-green transition hover:bg-white/10 hover:border-white/30 active:scale-95">
              Devenir partenaire
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
