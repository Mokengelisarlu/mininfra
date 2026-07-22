"use client";

import React from "react";
import { Footer } from "@/app/components";
import { 
  Route, 
  Droplets, 
  Compass, 
  Building, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  Building2, 
  Map, 
  Hammer 
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Route, Droplets, Compass, Building, ShieldCheck, FileText, Building2, Map, Hammer,
};

interface TechnicalOrg {
  _id: string;
  acronym: string;
  name: string;
  role?: string;
  description?: string;
  icon?: string;
}

interface ProvincialDivision {
  _id: string;
  acronym?: string;
  name: string;
  description?: string;
}

interface CtiOffice {
  _id: string;
  name: string;
  location?: string;
  jurisdiction?: string;
}

interface CadastreOffice {
  _id: string;
  name: string;
  location?: string;
  jurisdiction?: string;
}

interface Props {
  technicalOrgs: TechnicalOrg[];
  provincialDivisions: ProvincialDivision[];
  ctiOffices: CtiOffice[];
  cadastreOffices: CadastreOffice[];
}

const defaultTechnicalOrgs: TechnicalOrg[] = [
  { _id: "1", acronym: "OVD", name: "Office des Voiries et Drainage", role: "Infrastructures Urbaines & Assainissement", description: "Établissement public à caractère technique chargé de l'asphaltage, du pavage de la voirie urbaine, ainsi que de la construction et du curage des systèmes d'évacuation des eaux pluviales (drainages) dans les agglomérations urbaines de la province.", icon: "Droplets" },
  { _id: "2", acronym: "OR", name: "Office des Routes", role: "Réseau Routier Interurbain", description: "Organisme public responsable de la planification, de la construction, de la réhabilitation et de la maintenance des routes nationales et provinciales, ainsi que des ponts de liaison interurbains de la province.", icon: "Route" },
  { _id: "3", acronym: "BTC", name: "Bureau Technique de Contrôle", role: "Audit & Contrôle Technique", description: "Entité chargée de l'expertise, du contrôle de la qualité des matériaux de construction, de l'audit technique et de la surveillance de la conformité réglementaire sur l'ensemble des chantiers d'infrastructures publics.", icon: "Compass" },
  { _id: "4", acronym: "ACGT", name: "Agence Congolaise des Grands Travaux", role: "Grands Projets & Maîtrise d'Ouvrage", description: "Structure de pilotage et de gestion des grands projets d'infrastructures publiques et de génie civil, intervenant en tant que maître d'ouvrage délégué pour les chantiers d'envergure provinciale.", icon: "Building" },
  { _id: "5", acronym: "GUPEC", name: "Guichet Unique de délivrance des Permis de Construire", role: "Urbanisme & Autorisations Administratives", description: "Service public unifié chargé de centraliser, d'instruire et de délivrer les permis de construire pour l'ensemble des projets immobiliers et de construction au sein de la province.", icon: "FileText" },
];

const defaultProvincialDivisions: ProvincialDivision[] = [
  { _id: "1", acronym: "DPIAT", name: "Division Provinciale des Infrastructures et Aménagement du Territoire", description: "Coordination et planification stratégique des infrastructures et aménagement du territoire au niveau provincial." },
  { _id: "2", name: "Division Provinciale des Infrastructures et Travaux publics", description: "Gestion opérationnelle, maintenance et exécution des chantiers de travaux publics sous tutelle provinciale." },
  { _id: "3", name: "Division Provinciale de l'Habitat", description: "Régulation des logements, gestion du patrimoine immobilier et amélioration des conditions de l'habitat social." },
  { _id: "4", name: "Division Provinciale de l'Urbanisme", description: "Contrôle des plans d'aménagement urbain, planification foncière et régulation de l'espace bâti municipal." },
  { _id: "5", name: "Division Provinciale de l'Aménagement du Territoire", description: "Planification globale de l'utilisation du sol, équilibre territorial et préservation des zones provinciales." },
];

const defaultCtiOffices: CtiOffice[] = [
  { _id: "1", name: "CTI Lubumbashi Est", location: "Lubumbashi", jurisdiction: "Est" },
  { _id: "2", name: "CTI Lubumbashi Ouest", location: "Lubumbashi", jurisdiction: "Ouest" },
  { _id: "3", name: "CTI Lubumbashi Plateau", location: "Lubumbashi", jurisdiction: "Plateau" },
  { _id: "4", name: "CTI Kipushi Nord", location: "Kipushi", jurisdiction: "Nord" },
  { _id: "5", name: "CTI Kipushi Sud", location: "Kipushi", jurisdiction: "Sud" },
];

const defaultCadastreOffices: CadastreOffice[] = [
  { _id: "1", name: "Lubumbashi Est", location: "Lubumbashi", jurisdiction: "Est" },
  { _id: "2", name: "Lubumbashi Ouest", location: "Lubumbashi", jurisdiction: "Ouest" },
  { _id: "3", name: "Lubumbashi Plateau", location: "Lubumbashi", jurisdiction: "Plateau" },
  { _id: "4", name: "Kipushi Nord", location: "Kipushi", jurisdiction: "Nord" },
  { _id: "5", name: "Kipushi Sud", location: "Kipushi", jurisdiction: "Sud" },
];

const colorClasses = [
  "from-drc-blue/20 to-drc-blue/5 text-drc-blue",
  "from-drc-yellow-light/40 to-drc-yellow-light/10 text-amber-600",
  "from-drc-red-light/20 to-drc-red-light/5 text-drc-red",
  "from-drc-blue/20 to-drc-blue/5 text-drc-blue",
  "from-drc-yellow-light/40 to-drc-yellow-light/10 text-amber-600",
];

export default function ServicesRattachesContent({
  technicalOrgs: technicalOrgsProp,
  provincialDivisions: provincialDivisionsProp,
  ctiOffices: ctiOfficesProp,
  cadastreOffices: cadastreOfficesProp,
}: Props) {
  const technicalOrgs = technicalOrgsProp?.length ? technicalOrgsProp : defaultTechnicalOrgs;
  const provincialDivisions = provincialDivisionsProp?.length ? provincialDivisionsProp : defaultProvincialDivisions;
  const ctiOffices = ctiOfficesProp?.length ? ctiOfficesProp : defaultCtiOffices;
  const cadastreOffices = cadastreOfficesProp?.length ? cadastreOfficesProp : defaultCadastreOffices;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Les <span className="text-drc-blue">Services Rattachés</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300">
              Les offices techniques, directions opérationnelles et divisions administratives sous tutelle opérationnelle du ministère provincial.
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
              Rôle et Missions Institutionnels
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Les services rattachés, divisions provinciales, conservations des titres immobiliers et services du cadastre jouent un rôle stratégique et opérationnel crucial dans l'exécution des politiques publiques du Ministère Provincial. Ils assurent la mise en œuvre technique, le contrôle de conformité, la gestion foncière et le développement des infrastructures urbaines et interurbaines sur toute l'étendue de la province.
            </p>
          </div>
        </section>

        {/* Organismes Techniques Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Organismes Techniques
            </h2>
            <p className="text-gray-500 mt-2">
              Les offices et agences spécialisés assurant la mise en œuvre technique et le contrôle de qualité des travaux de génie civil et d'urbanisme.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {technicalOrgs.map((org, idx) => {
              const Icon = iconMap[org.icon || ""] || Compass;
              const color = colorClasses[idx % colorClasses.length];
              return (
                <div
                  key={org._id}
                  className="flex flex-col justify-between rounded-3xl bg-white border border-gray-100 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-gray-50 to-transparent -z-10 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color}`}>
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-drc-blue uppercase tracking-wider bg-drc-blue/5 px-2.5 py-0.5 rounded-full">
                          {org.acronym}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 leading-snug mt-1">{org.name}</h3>
                      </div>
                    </div>
                    
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-3">
                      {org.role}
                    </span>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {org.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400 font-semibold">
                    <span>Tutelle technique</span>
                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] text-green-700 uppercase tracking-wide">Actif</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Divisions Provinciales Section */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
              Divisions Provinciales
            </h2>
            <p className="text-gray-500 mt-2">
              Les structures administratives déconcentrées assurant la gestion sectorielle de la province.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {provincialDivisions.map((div) => {
              const Icon = Building;
              return (
                <div
                  key={div._id}
                  className="flex gap-4 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue">
                    <Icon size={22} />
                  </div>
                  <div>
                    {div.acronym && (
                      <span className="text-[10px] font-bold text-drc-blue uppercase tracking-wider bg-drc-blue/10 px-2 py-0.5 rounded-md mb-1.5 inline-block">
                        {div.acronym}
                      </span>
                    )}
                    <h3 className="text-base font-bold text-gray-900 leading-snug">
                      {div.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed mt-2">
                      {div.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tableaux Administratifs Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 grid gap-12 lg:grid-cols-2">
          {/* CTI Table */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
                Conservateurs des Titres Immobiliers (CTI)
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Bureaux administratifs chargés de la gestion, de l'enregistrement foncier et de la conservation des titres immobiliers.
              </p>
            </div>
            
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th className="py-4 px-6">Bureau (CTI)</th>
                      <th className="py-4 px-6">Ressort Territorial</th>
                      <th className="py-4 px-6">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    {ctiOffices.map((cti) => (
                      <tr key={cti._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-gray-900">{cti.name}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-drc-blue" />
                            {cti.location} ({cti.jurisdiction})
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] text-green-700 font-bold uppercase tracking-wider">
                            Officiel
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Cadastre Table */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight border-b border-gray-100 pb-4">
                Division du Cadastre
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Subdivisions techniques responsables des levés topographiques, du bornage et de la délimitation foncière des parcelles.
              </p>
            </div>
            
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th className="py-4 px-6">Circonscription</th>
                      <th className="py-4 px-6">Ressort Territorial</th>
                      <th className="py-4 px-6">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    {cadastreOffices.map((cad) => (
                      <tr key={cad._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-gray-900">{cad.name}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-drc-blue" />
                            {cad.location} ({cad.jurisdiction})
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] text-green-700 font-bold uppercase tracking-wider">
                            Officiel
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
