"use client";

import React from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  ShieldCheck,
  Building,
  Briefcase,
  Laptop
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Building, ShieldCheck, Briefcase, Laptop, FileText, Clock,
};

interface EService {
  _id: string;
  title: string;
  description?: string;
  status?: string;
  icon?: string;
  link?: string;
}

interface Props {
  services: EService[];
}

export default function EServicesContent({ services }: Props) {

  const guideSteps = [
    "Création ou connexion à votre compte usager sécurisé.",
    "Sélection du service ou de la démarche souhaitée.",
    "Remplissage du formulaire en ligne et téléversement des pièces justificatives requises.",
    "Validation et soumission électronique du dossier.",
    "Suivi de l'état d'avancement de votre requête via le tableau de bord."
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 flex flex-col items-center">
            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-white/10 p-3 backdrop-blur-md">
              <Laptop size={32} className="text-white" />
            </div>
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Portail des <span className="text-drc-blue">E-Services</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300 font-medium tracking-wide">
              MINISTÈRE PROVINCIAL DES ITP
            </p>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="mx-auto max-w-7xl px-4 mt-8">
          <div className="rounded-3xl bg-white p-8 md:p-10 shadow-lg border border-gray-100/80 text-center max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
              Démarches Administratives en Ligne
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Bienvenue sur le portail numérique du Ministère. Les E-Services permettent aux usagers professionnels (ingénieurs, entreprises de construction, bureaux d'études) ainsi qu'aux citoyens d’effectuer leurs démarches administratives officielles de manière simplifiée, rapide et sécurisée.
            </p>
          </div>
        </section>

        {/* Services Disponibles Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight pb-4">
              Catalogue des Services
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon || ""] || Laptop;
              const isAvailable = service.status === "disponible";
              return (
                <div 
                  key={service._id} 
                  className={`flex flex-col bg-white rounded-3xl border border-gray-100 p-8 transition-all duration-300 ${
                    isAvailable ? "shadow-lg hover:shadow-xl hover:-translate-y-1" : "shadow-sm opacity-80"
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                      isAvailable ? "bg-drc-blue/10 text-drc-blue" : "bg-gray-100 text-gray-400"
                    }`}>
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    {isAvailable ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700 uppercase tracking-wider">
                        <CheckCircle2 size={12} /> Disponible
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-[10px] font-bold text-gray-500 uppercase tracking-wider border border-gray-200">
                        <Clock size={12} /> {service.status}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 leading-snug mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-gray-50 mt-auto">
                    <button 
                      disabled={!isAvailable}
                      className={`w-full py-2.5 rounded-xl text-sm font-bold transition-colors ${
                        isAvailable 
                          ? "bg-drc-blue text-white hover:bg-drc-blue-dark shadow-md" 
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {isAvailable ? "Accéder au service" : "En cours de développement"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Guide et Informations Importantes Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-2">
            
            {/* Guide de demande */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                  <FileText size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Guide de Démarche
                </h3>
              </div>
              <p className="text-gray-600 mb-6 text-sm">
                Pour assurer le traitement rapide de votre demande, veuillez suivre la procédure numérique standardisée :
              </p>
              <ul className="space-y-4">
                {guideSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700 text-sm">{step}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Informations requises</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Assurez-vous de disposer de tous les documents justificatifs numérisés (PDF, JPEG) avant d'initier une démarche en ligne.
                </p>
              </div>
            </div>

            {/* Informations importantes */}
            <div className="bg-gray-900 rounded-3xl border border-gray-800 p-8 shadow-sm text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <AlertCircle size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white/10 text-white p-2 rounded-lg">
                    <AlertCircle size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Informations Importantes
                  </h3>
                </div>
                
                <div className="space-y-6 mt-8">
                  <div>
                    <h4 className="text-sm font-bold text-drc-blue mb-1 uppercase tracking-wider">
                      Délais de traitement
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Les délais de traitement sont donnés à titre indicatif et dépendent de la complexité de chaque dossier ainsi que de la charge des services instructeurs.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-drc-blue mb-1 uppercase tracking-wider">
                      Authenticité des documents
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Toute soumission de demande nécessite des documents officiels valides. La falsification de pièces justificatives entraîne le rejet immédiat du dossier et des poursuites légales.
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-800">
                    <h4 className="text-sm font-bold text-white mb-2">
                      Assistance Technique
                    </h4>
                    <p className="text-sm text-gray-400 mb-4">
                      En cas de difficulté lors de l'utilisation du portail E-Services, notre support technique est à votre disposition.
                    </p>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-black bg-white hover:bg-gray-100 transition-colors px-4 py-2 rounded-lg">
                      Contacter le support
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
