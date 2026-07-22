"use client";

import React from "react";
import { Footer } from "@/app/components";
import { 
  User, 
  Users, 
  Shield, 
  Settings, 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  Compass, 
  Building, 
  Map, 
  Construction, 
  Landmark,
  Bell
} from "lucide-react";
import Link from "next/link";

export default function OrganigrammeContent() {

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              L&apos;<span className="text-drc-blue">Organigramme</span> du Ministère
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300">
              Structure hiérarchique officielle et organisation fonctionnelle de l&apos;administration provinciale.
            </p>
          </div>
        </section>

        {/* Back Link */}
        <div className="mx-auto max-w-7xl px-4 pt-8">
          <Link href="/ministere" className="inline-flex items-center gap-2 text-sm font-bold text-drc-blue hover:underline">
            &larr; Retour au Ministère
          </Link>
        </div>

        {/* Diagram Area */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="rounded-3xl bg-white border border-gray-100 p-6 md:p-12 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
              Structure Hiérarchique & Organisationnelle
            </h2>
            
            {/* Short Institutional Text */}
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed text-sm md:text-base">
              Cet organigramme institutionnel présente la structure administrative et fonctionnelle du Ministère. 
              Il illustre les relations de commandement et de coordination entre l&apos;autorité politique (le Ministre), 
              le Cabinet avec ses conseillers thématiques et ses services d&apos;appui administratifs, 
              ainsi que les structures techniques d&apos;exécution et d&apos;administration centrale sous tutelle.
            </p>

            {/* Hierarchical Tree Container */}
            <div className="flex flex-col items-center">
              
              {/* Level 1: Le Ministre (Top) */}
              <div className="relative flex flex-col items-center w-full">
                <div className="rounded-3xl bg-drc-blue p-6 text-white text-center shadow-lg border border-white/10 w-full max-w-md transition-transform duration-300 hover:scale-[1.02]">
                  <span className="text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full font-bold">Autorité Provinciale</span>
                  <h3 className="text-2xl font-bold mt-3">Le Ministre</h3>
                  <p className="text-xs text-white/80 mt-1 uppercase tracking-wider">Infrastructures & Travaux Publics</p>
                  <p className="text-sm mt-3 text-white/90">Direction politique stratégique, ordonnateur principal et autorité suprême du Ministère.</p>
                </div>
                {/* Connector line down */}
                <div className="h-10 w-0.5 bg-gray-300" />
              </div>

              {/* Level 2: Directeur de Cabinet */}
              <div className="relative flex flex-col items-center w-full">
                <div className="rounded-3xl bg-white border-2 border-amber-400/40 p-6 text-center shadow-md w-full max-w-sm transition-transform duration-300 hover:scale-[1.02]">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-2">
                    <Briefcase size={20} />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Coordination du Cabinet</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">Directeur de Cabinet</h3>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    Supervision administrative et politique du Cabinet, coordination générale des conseillers et interface officielle de l&apos;autorité ministérielle.
                  </p>
                </div>
                {/* Connector line down */}
                <div className="h-10 w-0.5 bg-gray-300" />
              </div>

              {/* Level 3: Conseillers */}
              <div className="relative flex flex-col items-center w-full">
                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">Collège des Conseillers (Politique & Technique)</span>
                
                {/* Horizontal line for desktop, hidden on mobile */}
                <div className="absolute top-8 left-1/6 right-1/6 h-0.5 bg-gray-200 hidden md:block" style={{ width: "66%", left: "17%" }} />

                <div className="grid md:grid-cols-3 gap-6 pt-4 w-full max-w-4xl relative">
                  
                  {/* Advisor 1 */}
                  <div className="flex flex-col items-center relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-4 w-0.5 bg-gray-200 hidden md:block" />
                    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm text-center w-full transition-shadow hover:shadow-md h-full flex flex-col items-center justify-start">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue mb-3">
                        <Construction size={20} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm">Conseiller en charge des Infrastructures</h4>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                        Élaboration des politiques routières, suivi des chantiers provinciaux de génie civil et coordination des ponts et chaussées.
                      </p>
                    </div>
                  </div>

                  {/* Advisor 2 */}
                  <div className="flex flex-col items-center relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-4 w-0.5 bg-gray-200 hidden md:block" />
                    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm text-center w-full transition-shadow hover:shadow-md h-full flex flex-col items-center justify-start">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700 mb-3">
                        <Building size={20} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm">Conseiller en charge de l’Urbanisme et Habitat</h4>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                        Suivi des normes de construction, projets immobiliers d&apos;intérêt public et directives de développement urbain.
                      </p>
                    </div>
                  </div>

                  {/* Advisor 3 */}
                  <div className="flex flex-col items-center relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-4 w-0.5 bg-gray-200 hidden md:block" />
                    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm text-center w-full transition-shadow hover:shadow-md h-full flex flex-col items-center justify-start">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-3">
                        <Map size={20} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm">Conseiller en charge de l’Aménagement et Affaires Foncières</h4>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                        Suivi cadastral, régulation foncière, attribution des titres de propriété et planification territoriale globale.
                      </p>
                    </div>
                  </div>

                </div>
                {/* Connector line down from center adviser */}
                <div className="h-10 w-0.5 bg-gray-300" />
              </div>

              {/* Level 4: Administration du Cabinet */}
              <div className="relative flex flex-col items-center w-full">
                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">Administration & Services de Soutien du Cabinet</span>
                
                <div className="bg-gray-50/50 border border-gray-100 rounded-3xl p-6 w-full max-w-4xl shadow-inner">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { role: "Secrétaire particulier", icon: Shield },
                      { role: "Chargé des missions", icon: Compass },
                      { role: "Secrétaire de Cabinet", icon: FileText },
                      { role: "Encodeur", icon: Settings },
                      { role: "Protocole", icon: Users },
                      { role: "Hôtesse", icon: User },
                      { role: "Huissier", icon: Bell }
                    ].map((admin, idx) => {
                      const Icon = admin.icon;
                      return (
                        <div key={idx} className="bg-white border border-gray-200/60 rounded-xl p-4 text-center flex flex-col items-center justify-center shadow-xs transition-all hover:border-gray-300">
                          <div className="p-2 rounded-lg bg-gray-50 text-gray-500 mb-2">
                            <Icon size={16} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700 leading-snug">{admin.role}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Connector line down */}
                <div className="h-10 w-0.5 bg-gray-300" />
              </div>

              {/* Level 5: Structures Techniques et Administratives */}
              <div className="relative flex flex-col items-center w-full">
                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">Structures Techniques & Administratives</span>
                
                <div className="grid md:grid-cols-5 gap-4 w-full max-w-6xl">
                  
                  {/* Secrétariat Général */}
                  <div className="bg-white border border-gray-100 border-t-4 border-drc-blue rounded-2xl p-5 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div>
                      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue mb-3">
                        <ShieldCheck size={18} />
                      </div>
                      <h5 className="font-bold text-gray-900 text-xs">Secrétariat Général</h5>
                      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                        Administration centrale publique assurant la permanence et l&apos;exécution technique des décisions.
                      </p>
                    </div>
                  </div>

                  {/* Services Rattachés */}
                  <div className="bg-white border border-gray-100 border-t-4 border-green-600 rounded-2xl p-5 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div>
                      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-700 mb-3">
                        <Settings size={18} />
                      </div>
                      <h5 className="font-bold text-gray-900 text-xs">Services Rattachés</h5>
                      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                        Organismes spécialisés d&apos;exécution et de contrôle technique (OVD, OR, BTC, ACGT, GUPEC).
                      </p>
                    </div>
                  </div>

                  {/* Divisions Provinciales */}
                  <div className="bg-white border border-gray-100 border-t-4 border-amber-500 rounded-2xl p-5 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div>
                      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-3">
                        <Building size={18} />
                      </div>
                      <h5 className="font-bold text-gray-900 text-xs">Divisions Provinciales</h5>
                      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                        Services déconcentrés sectoriels (Infrastructures, ITP, Habitat, Urbanisme, Aménagement).
                      </p>
                    </div>
                  </div>

                  {/* CTI */}
                  <div className="bg-white border border-gray-100 border-t-4 border-red-500 rounded-2xl p-5 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div>
                      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 mb-3">
                        <Landmark size={18} />
                      </div>
                      <h5 className="font-bold text-gray-900 text-xs">CTI</h5>
                      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                        Circonscriptions foncières (Conservateurs des Titres Immobiliers) chargées de la gestion des titres fonciers de la province.
                      </p>
                    </div>
                  </div>

                  {/* Division du Cadastre */}
                  <div className="bg-white border border-gray-100 border-t-4 border-purple-500 rounded-2xl p-5 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1">
                    <div>
                      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600 mb-3">
                        <Map size={18} />
                      </div>
                      <h5 className="font-bold text-gray-900 text-xs">Division du Cadastre</h5>
                      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                        Bureau cartographique de mesurage, de délimitation parcellaire, de topographie et de bornage.
                      </p>
                    </div>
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
