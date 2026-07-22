"use client";

import { PortableText, type PortableTextBlock } from "@portabletext/react";
import ScrollReveal from "./ScrollReveal";

interface EditorialProps {
  portrait?: { url: string; alt?: string } | null;
  quote?: string | null;
  body?: PortableTextBlock[] | null;
  ministerName?: string | null;
  ministerTitle?: string | null;
  sectionTitle?: string | null;
}

const FALLBACK = {
  portrait: "/minstre.png",
  portraitAlt: "Portrait du Ministre",
  quote:
    "Transformer le Haut-Katanga n\u2019est pas une simple ambition, c\u2019est un devoir que nous portons avec rigueur et d\u00e9termination pour le bien-\u00eatre de nos concitoyens.",
  body: [
    { _type: "block" as const, style: "normal", _key: "b1", markDefs: [], children: [{ _type: "span" as const, _key: "s1", text: "Chers compatriotes, la modernisation de nos infrastructures est la clé de voûte de notre développement économique. Sous l\u2019impulsion de notre Gouvernement Provincial, nous engageons des chantiers historiques pour désenclaver nos territoires et fluidifier nos échanges." }] },
    { _type: "block" as const, style: "normal", _key: "b2", markDefs: [], children: [{ _type: "span" as const, _key: "s2", text: "Chaque route asphaltée, chaque pont jeté et chaque bâtiment public érigé est un pas de plus vers l\u2019avenir prospère que nous bâtissons ensemble, pierre par pierre." }] },
  ],
  ministerName: "Jean-Claude SENGA KAFINDO",
  ministerTitle: "Ministre Provincial",
  sectionTitle: "Mot du Ministre",
};

export default function MotDuMinistre({
  portrait,
  quote,
  body,
  ministerName,
  ministerTitle,
  sectionTitle,
}: EditorialProps) {
  const portraitUrl = portrait?.url ?? FALLBACK.portrait;
  const portraitAlt = portrait?.alt ?? FALLBACK.portraitAlt;
  const quoteText = quote || FALLBACK.quote;
  const minister = ministerName || FALLBACK.ministerName;
  const title = ministerTitle || FALLBACK.ministerTitle;
  const heading = sectionTitle || FALLBACK.sectionTitle;

  return (
    <section
      id="mot-du-ministre"
      className="bg-canvas-light py-24 px-4 overflow-hidden snap-start"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          <ScrollReveal className="shrink-0 text-center lg:text-left" delay={0}>
            <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-surface-soft shadow-2xl lg:h-[520px] lg:w-[420px]">
              <img
                src={portraitUrl}
                alt={portraitAlt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-green/5 blur-3xl" />
          </ScrollReveal>

          <ScrollReveal className="relative max-w-xl" delay={150}>
            <span className="mb-4 inline-block rounded-full bg-green/10 px-4 py-1.5 typography-caption-sm font-bold uppercase tracking-widest text-green">
              Vision &amp; Leadership
            </span>
            <h3 className="typography-display-lg text-ink mb-8">
              {heading.split(" ").map((word, i) => {
                const lastWord = heading.split(" ").length - 1;
                return i === lastWord ? (
                  <span key={i} className="text-green">
                    {word}{" "}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                );
              })}
            </h3>
            <div className="space-y-6 typography-body-md text-body-light">
              {quoteText && (
                <p className="font-medium text-ink border-l-4 border-green pl-6 py-2 italic">
                  &quot;{quoteText}&quot;
                </p>
              )}
              {body && body.length > 0 ? (
                <PortableText
                  value={body}
                  components={{
                    block: {
                      normal: ({ children }) => <p>{children}</p>,
                    },
                  }}
                />
              ) : (
                FALLBACK.body.map((block, i) => (
                  <p key={i}>
                    {block.children
                      ?.filter((c): c is { _type: "span"; _key: string; text: string } => c._type === "span")
                      .map((c) => c.text)
                      .join("")}
                  </p>
                ))
              )}
            </div>
            <div className="mt-10 leading-tight">
              <p className="typography-body-md uppercase italic text-ink">
                {minister}
              </p>
              <p className="typography-caption-sm font-bold text-mute-light uppercase tracking-tighter">
                {title}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
