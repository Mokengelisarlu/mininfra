"use client";

import React from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { 
  Building2, 
  Layers, 
  Network, 
  CheckCircle2
} from "lucide-react";

export default function SecretariatContent() {

  const missions = [
    "Coordination des directions techniques",
    "Suivi administratif des services",
    "Mise en œuvre des décisions du cabinet",
    "Supervision des divisions provinciales"
  ];

  const organisationInterne = [
    { title: "Secrétariat Général", description: "Organe de direction et de coordination globale." },
    { title: "Directions Techniques", description: "Entités chargées de l'exécution des politiques sectorielles." },
    { title: "Services Administratifs", description: "Structures d'appui pour la gestion des ressources humaines, financières et matérielles." }
  ];

  const directionsList = [
    { name: "Directions des infrastructures", icon: Building2 },
    { name: "Directions de l’urbanisme", icon: Building2 },
    { name: "Directions de l’habitat", icon: Building2 },
    { name: "Directions de l’aménagement du territoire", icon: Building2 },
  ];

  const relations = [
    { entity: "Le Ministre", relation: "Exécution des directives politiques et compte-rendu des activités administratives." },
    { entity: "Le Cabinet", relation: "Collaboration étroite pour la mise en œuvre des décisions stratégiques." },
    { entity: "Les Services Rattachés", relation: "Supervision administrative et coordination technique de leurs activités." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Secrétariat <span className="text-drc-blue">Général</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300 font-medium tracking-wide">
              DU MINISTÈRE ITP
            </p>
          </div>
        </section>

        {/* Back Link */}
        <div className="mx-auto max-w-7xl px-4 pt-8">
          <Link href="/ministere" className="inline-flex items-center gap-2 text-sm font-bold text-drc-blue hover:underline">
            &larr; Retour au Ministère
          </Link>
        </div>

        {/* Introduction Section */}
        <section className="mx-auto max-w-7xl px-4 mt-8">
          <div className="rounded-3xl bg-white p-8 md:p-10 shadow-lg border border-gray-100/80">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4 border-l-4 border-drc-blue pl-4">
              Rôle Général
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Le Secrétariat Général est l'instance administrative centrale chargée de la coordination des services techniques et administratifs du ministère. Il assure la permanence de l'action administrative et garantit la mise en œuvre efficace des politiques publiques définies par le Ministère.
            </p>
          </div>
        </section>

        {/* Missions Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Rôle et Missions
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {missions.map((mission, idx) => (
              <div key={idx} className="flex items-start gap-4 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                <CheckCircle2 className="text-drc-blue shrink-0 mt-0.5" size={24} />
                <p className="text-gray-800 font-medium">{mission}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Organisation Interne Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Organisation Interne
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {organisationInterne.map((org, idx) => (
              <div key={idx} className="flex flex-col items-center text-center rounded-2xl bg-white border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-drc-blue/10 text-drc-blue mb-4">
                  <Layers size={28} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{org.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{org.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Directions et Services Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Directions et Services
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {directionsList.map((dir, idx) => {
              const Icon = dir.icon;
              return (
                <div key={idx} className="flex gap-4 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-600 border border-gray-200">
                    <Icon size={20} />
                  </div>
                  <div className="flex items-center">
                    <h3 className="text-sm font-bold text-gray-900 leading-snug">
                      {dir.name}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Position dans l'organigramme Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Position dans l'Organigramme
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <th className="py-4 px-6 w-1/3">Relation avec</th>
                    <th className="py-4 px-6">Nature de la relation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                  {relations.map((rel, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6 font-semibold text-gray-900 flex items-center gap-2">
                        <Network size={16} className="text-drc-blue" />
                        {rel.entity}
                      </td>
                      <td className="py-4 px-6">{rel.relation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
