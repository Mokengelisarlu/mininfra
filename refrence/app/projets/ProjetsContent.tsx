"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { 
  MapPin, 
  CheckCircle2, 
  Construction, 
  ArrowRight,
  Hammer,
  CalendarDays
} from "lucide-react";

interface Project {
  _id: string;
  name: string;
  location?: string;
  type?: string;
  status?: "en_cours" | "termine" | "futur";
  description?: string;
  image?: string;
  locality?: string;
}

interface Props {
  projects: Project[];
}

export default function ProjetsContent({ projects }: Props) {
  const [activeTab, setActiveTab] = useState<"tous" | "en_cours" | "termine" | "futur">("tous");

  const filteredProjects = activeTab === "tous" 
    ? projects 
    : projects.filter(p => p.status === activeTab);

  const renderStatusBadge = (status: Project["status"]) => {
    switch (status) {
      case "en_cours":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-drc-yellow-light/20 px-2.5 py-1 text-[10px] font-bold text-amber-700 uppercase tracking-wider">
            <Construction size={12} /> En cours
          </span>
        );
      case "termine":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-bold text-green-700 uppercase tracking-wider">
            <CheckCircle2 size={12} /> Terminé
          </span>
        );
      case "futur":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-700 uppercase tracking-wider">
            <CalendarDays size={12} /> Futur / Planifié
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Projets et <span className="text-drc-blue">Réalisations</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300 font-medium tracking-wide">
              MINISTÈRE PROVINCIAL DES ITP
            </p>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="mx-auto max-w-7xl px-4 mt-8">
          <div className="rounded-3xl bg-white p-8 md:p-10 shadow-lg border border-gray-100/80">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4 border-l-4 border-drc-blue pl-4">
              Suivi des Chantiers
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Le ministère supervise de nombreux projets d’infrastructures et d’aménagement du territoire à l’échelle provinciale. Cette section présente l'état d'avancement des grands chantiers visant à moderniser notre province et à améliorer les conditions de vie de la population.
            </p>
          </div>
        </section>

        {/* Projets Section avec Filtres */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          {/* Filters */}
          <div className="mb-10 flex flex-wrap gap-3 justify-center md:justify-start">
            <button 
              onClick={() => setActiveTab("tous")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeTab === "tous" 
                  ? "bg-drc-blue text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Tous les projets
            </button>
            <button 
              onClick={() => setActiveTab("en_cours")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeTab === "en_cours" 
                  ? "bg-amber-500 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              En cours
            </button>
            <button 
              onClick={() => setActiveTab("termine")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeTab === "termine" 
                  ? "bg-green-600 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Terminés
            </button>
            <button 
              onClick={() => setActiveTab("futur")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeTab === "futur" 
                  ? "bg-gray-800 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Futurs (Planifiés)
            </button>
          </div>

          {/* Grid de Projets */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((projet) => (
              <div 
                key={projet._id} 
                className="flex flex-col bg-white rounded-3xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="h-48 bg-gray-100 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent z-10" />
                  {projet.image ? (
                    <img src={projet.image} alt={projet.name} className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <Hammer size={48} className="text-gray-300 group-hover:scale-110 transition-transform duration-500" />
                  )}
                  <div className="absolute top-4 right-4 z-20">
                    {renderStatusBadge(projet.status)}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs font-bold text-drc-blue uppercase tracking-wider mb-3">
                    <span className="bg-drc-blue/10 px-2 py-1 rounded-md">{projet.type}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 leading-snug mb-3">
                    {projet.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{projet.location}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                    {projet.description}
                  </p>
                  
                  <div className="pt-4 border-t border-gray-100 mt-auto">
                    <button className="text-sm font-bold text-drc-blue hover:text-drc-blue-dark flex items-center gap-2 group-hover:gap-3 transition-all">
                      Voir les détails <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
              <p className="text-gray-500">Aucun projet trouvé pour ce critère.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
