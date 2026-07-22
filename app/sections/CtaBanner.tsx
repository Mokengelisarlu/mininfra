"use client";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-drc-blue py-20 px-4">
      <div className="absolute -left-10 -top-10 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-drc-yellow/5 blur-3xl" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h3 className="text-3xl font-bold text-white md:text-5xl">
          Participez au <span className="text-drc-yellow">développement</span> de votre province
        </h3>
        <p className="mx-auto mt-6 max-w-2xl text-base text-white/80">
          Entrepreneurs, entreprises de construction, ingénieurs — rejoignez
          nos appels d&apos;offres et contribuez à bâtir l&apos;avenir du Congo.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-lg bg-white px-8 py-4 text-sm font-bold text-drc-blue shadow-lg shadow-black/10 transition hover:bg-gray-50 hover:shadow-xl active:scale-95">
            Consulter les appels d&apos;offres
          </button>
          <button className="rounded-lg border-2 border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/30 active:scale-95">
            Devenir partenaire
          </button>
        </div>
      </div>
    </section>
  );
}
