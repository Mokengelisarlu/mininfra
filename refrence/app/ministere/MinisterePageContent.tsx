"use client";

import React from "react";
import { Footer } from "@/app/components";
import { UserCheck, Briefcase, Layers, Building2, Wrench, Network, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function MinisterePageContent() {

  const cards = [
    {
      title: "Le Ministre",
      description: "Présentation de Jean-Claude SENGA KAFINDO, son parcours, sa vision de développement et son message pour la province.",
      href: "/ministere/ministre",
      icon: UserCheck,
      color: "from-drc-blue/20 to-drc-blue/5 text-drc-blue",
    },
    {
      title: "Le Cabinet du Ministre",
      description: "Découvrez l'équipe d'experts et de conseillers techniques qui accompagnent le Ministre dans ses orientations stratégiques.",
      href: "/ministere/cabinet",
      icon: Briefcase,
      color: "from-drc-yellow-light/40 to-drc-yellow-light/10 text-amber-600",
    },
    {
      title: "Les Portefeuilles",
      description: "Les domaines de compétences clés : Infrastructures, Travaux Publics, Urbanisme, Habitat, Aménagement et Foncier.",
      href: "/ministere/portefeuilles",
      icon: Layers,
      color: "from-drc-red-light/20 to-drc-red-light/5 text-drc-red",
    },
    {
      title: "Le Secrétariat Général",
      description: "L'administration centrale chargée d'exécuter et de coordonner les politiques publiques du ministère.",
      href: "/ministere/secretariat",
      icon: Building2,
      color: "from-drc-blue/20 to-drc-blue/5 text-drc-blue",
    },
    {
      title: "Les Services Rattachés",
      description: "Les entités et offices provinciaux sous tutelle technique opérationnelle pour le suivi des travaux et projets.",
      href: "/ministere/services-rattaches",
      icon: Wrench,
      color: "from-drc-yellow-light/40 to-drc-yellow-light/10 text-amber-600",
    },
    {
      title: "L'Organigramme",
      description: "Une vue d'ensemble sur la hiérarchie institutionnelle et la répartition des responsabilités au sein du ministère.",
      href: "/ministere/organigramme",
      icon: Network,
      color: "from-drc-red-light/20 to-drc-red-light/5 text-drc-red",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker py-24 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,135,81,0.15),transparent_60%)]" />
          <div className="absolute -bottom-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-drc-yellow/10 blur-3xl" />
          
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-6 mt-10 leading-tight">
              Le <span className="text-drc-blue">Ministère</span> Provincial
            </h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-gray-300 leading-relaxed">
              Présentation des organes, rôles et compétences du Ministère Provincial des Infrastructures, Urbanisme et Habitat, Aménagement du Territoire et Affaires Foncières du Haut-Katanga.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="mx-auto max-w-7xl px-4 -mt-10 relative z-20">
          {/* Main Info Card */}
          <div className="mb-16 rounded-3xl bg-white p-8 md:p-12 shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-drc-blue pl-4">
              Présentation Institutionnelle
            </h2>
            <div className="grid gap-8 md:grid-cols-2 text-gray-600 mt-6 leading-relaxed">
              <p>
                Le Ministère Provincial a pour mission principale la conception, le suivi opérationnel et l&apos;exécution des politiques relatives aux infrastructures d&apos;intérêt provincial, à l&apos;urbanisme, à l&apos;habitat, à l&apos;aménagement rationnel du territoire et aux affaires foncières. Il coordonne les efforts pour doter la province du Haut-Katanga d&apos;infrastructures durables et modernes.
              </p>
              <p>
                Sous la direction politique du Ministre Provincial, le ministère s&apos;appuie sur un Secrétariat Général, un Cabinet composé de conseillers techniques et juridiques, et de divers services opérationnels spécialisés pour répondre efficacement aux défis de désenclavement et de planification urbaine de notre région.
              </p>
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Link
                  key={idx}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-3xl bg-white border border-gray-100 p-8 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div>
                    {/* Icon Circle */}
                    <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color}`}>
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-drc-blue transition-colors mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-6">
                      {card.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-drc-blue group-hover:gap-3 transition-all mt-auto">
                    Découvrir <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
