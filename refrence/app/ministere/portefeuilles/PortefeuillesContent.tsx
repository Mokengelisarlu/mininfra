"use client";

import React from "react";
import { Footer } from "@/app/components";
import { Construction, Building, Home, Map, Landmark } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Construction, Building, Home, Map, Landmark,
};

interface Portefeuille {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  icon?: string;
  keyPoints?: string[];
}

interface Props {
  portefeuilles: Portefeuille[];
}

export default function PortefeuillesContent({ portefeuilles }: Props) {

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Les <span className="text-drc-blue">Portefeuilles</span> du Ministère
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300">
              Découvrez les cinq portefeuilles majeurs confiés à l&apos;administration provinciale pour guider le développement physique et structurel de la province du Haut-Katanga.
            </p>
          </div>
        </section>

        {/* Back Link */}
        <div className="mx-auto max-w-7xl px-4 pt-8">
          <Link href="/ministere" className="inline-flex items-center gap-2 text-sm font-bold text-drc-blue hover:underline">
            &larr; Retour au Ministère
          </Link>
        </div>

        {/* Portfolios Section */}
        <section className="mx-auto max-w-7xl px-4 py-10">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {portefeuilles.map((p) => {
              const Icon = iconMap[p.icon || ""] || Building;
              return (
                <div
                  key={p._id}
                  className="flex flex-col justify-between rounded-3xl bg-white border border-gray-100 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-drc-blue/10 text-drc-blue">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{p.subtitle}</span>
                        <h2 className="text-xl font-bold text-gray-900 leading-snug">{p.title}</h2>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                      {p.description}
                    </p>

                    {p.keyPoints && p.keyPoints.length > 0 && (
                      <div className="space-y-3 border-t border-gray-50 pt-6">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Secteurs clés</h4>
                        <ul className="space-y-2">
                          {p.keyPoints.map((pt, i) => (
                            <li key={i} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-drc-blue" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400 font-semibold">
                    <span>Statut : Opérationnel</span>
                    <span className="rounded-full bg-gray-50 px-2.5 py-1 text-[10px] text-gray-500 uppercase tracking-wide">Direction active</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
