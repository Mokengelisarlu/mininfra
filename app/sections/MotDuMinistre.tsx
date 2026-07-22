"use client";

export default function MotDuMinistre() {
  return (
    <section id="mot-du-ministre" className="bg-white py-24 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">

          <div className="relative shrink-0 text-center lg:text-left">
            <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-gray-50 shadow-2xl lg:h-[520px] lg:w-[420px]">
              <img
                src="/minstre.png"
                alt="Portrait Jean-Claude SENGA KAFINDO"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-drc-blue/5 blur-3xl shadow-blue-500/20" />
          </div>

          <div className="relative max-w-xl">
            <span className="mb-4 inline-block rounded-full bg-drc-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-drc-blue">
              Vision & Leadership
            </span>
            <h3
              className="text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl mb-8"
            >
              Mot du <span className="text-drc-blue">Ministre</span>
            </h3>

            <div className="space-y-6 text-lg leading-relaxed text-gray-600">
              <p className="font-medium text-gray-900 border-l-4 border-drc-blue pl-6 py-2 italic transition-colors hover:border-drc-blue-dark">
                &quot;Transformer le Haut-Katanga n&apos;est pas une simple ambition, c&apos;est un devoir que nous portons avec rigueur et détermination pour le bien-être de nos concitoyens.&quot;
              </p>
              <p>
                Chers compatriotes, la modernisation de nos infrastructures est la clé de voûte de notre développement économique. Sous l&apos;impulsion de notre Gouvernement Provincial, nous engageons des chantiers historiques pour désenclaver nos territoires et fluidifier nos échanges.
              </p>
              <p>
                Chaque route asphaltée, chaque pont jeté et chaque bâtiment public érigé est un pas de plus vers l&apos;avenir prospère que nous bâtissons ensemble, pierre par pierre.
              </p>
            </div>

            <div className="mt-10 leading-tight">
              <p className="text-lg uppercase italic text-gray-900">Jean-Claude SENGA KAFINDO</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Ministre Provincial</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
