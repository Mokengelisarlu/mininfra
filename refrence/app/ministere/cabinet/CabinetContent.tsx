"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";

const PlaceholderAvatar = () => (
  <div className="h-full w-full flex items-center justify-center text-gray-400 bg-gray-100">
    <svg className="h-full w-full p-3 opacity-80" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  </div>
);

const imageMap: Record<string, string> = {
  "Matthieu MWANZA MAMBWE": "/images/cabinet/Matthieu MWANZA MAMBWE.jpeg",
  "Georgette MONGI KUBUYA": "/images/cabinet/Georgette MONGI KUBUYA.jpeg",
  "MENA FUNDI ESO Adalbert": "/images/cabinet/Mena Fundi Eso Adalbert.jpeg",
  "Clément BILOLO MUAMBA": "/images/cabinet/Clément BILOLO MUAMBA .jpeg",
  "Emmanuel BADIBANGA MWAMBA": "/images/cabinet/Emmanuel Badibanga.jpeg",
  "Heritier KATANGA MASUASUA": "/images/cabinet/Heritier Katanga Masuasua.jpeg",
  "Tytyne KAKESE LEMANGOL": "/images/cabinet/Tytyne Kakese Lemangol.jpeg",
  "Florence ILUNGA KAFUKU": "/images/cabinet/Florence Ilunga Kafuku.jpeg",
  "Salomon KUTESHA NGANDI": "/images/cabinet/Salomon Kutesha Ngandi.jpeg",
  "Me Jean-Bosco BADIBANGA NGINDU": "/images/cabinet/Jean Bosco Badibanga.jpg",
};

interface StaffPhotoProps { name: string; }

const StaffPhoto = ({ name }: StaffPhotoProps) => {
  const [hasError, setHasError] = useState(false);
  const src = imageMap[name];

  if (!src || hasError) {
    return <PlaceholderAvatar />;
  }

  return (
    <img
      src={src}
      alt={`Portrait de ${name}`}
      onError={() => setHasError(true)}
      className="h-full w-full object-cover rounded-l-2xl transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
    />
  );
};

interface StaffMember {
  role: string;
  name: string | null;
  headline: string | null;
}

interface StaffSection {
  title: string;
  subtitle: string;
  columns: string;
  imageWidth: string;
  members: StaffMember[];
}

const sections: StaffSection[] = [
  {
    title: "Direction Politique",
    subtitle: "Les autorités de direction qui fixent les orientations stratégiques du cabinet et pilotent son action au quotidien.",
    columns: "md:grid-cols-2",
    imageWidth: "w-28 md:w-36",
    members: [
      { role: "Le Ministre Provincial", name: "Jean-Claude SENGA KAFINDO", headline: null },
      { role: "Directeur de Cabinet", name: "Me Jean-Bosco BADIBANGA NGINDU", headline: null },
    ],
  },
  {
    title: "Collège des Conseillers",
    subtitle: "Experts sectoriels chargés d'analyser les aspects techniques, juridiques et logistiques des dossiers ministériels.",
    columns: "md:grid-cols-3",
    imageWidth: "w-24 md:w-28",
    members: [
      { role: "Conseiller Technique en charge des Infrastructures", name: "Matthieu MWANZA MAMBWE", headline: "Conseiller en charge des Infrastructures" },
      { role: "Conseiller en charge de l'Urbanisme et Habitat", name: null, headline: "À attribuer" },
      { role: "Conseiller en charge de l'Aménagement et Affaires Foncières", name: "Georgette MONGI KUBUYA", headline: "À attribuer" },
    ],
  },
  {
    title: "Administration du Cabinet",
    subtitle: "L'équipe administrative assurant le secrétariat, l'agenda et la gestion physique des documents officiels.",
    columns: "sm:grid-cols-3",
    imageWidth: "w-20 md:w-24",
    members: [
      { role: "Secrétaire particulier", name: "MENA FUNDI ESO Adalbert", headline: null },
      { role: "Secrétaire de Cabinet", name: "Clément BILOLO MUAMBA", headline: null },
      { role: "Encodeur", name: "Emmanuel BADIBANGA MWAMBA", headline: null },
    ],
  },
  {
    title: "Organisation et Coordination",
    subtitle: "Missions de terrain, logistique d'accueil, protocole et gestion logistique quotidienne du Cabinet.",
    columns: "sm:grid-cols-2 lg:grid-cols-4",
    imageWidth: "w-20",
    members: [
      { role: "Chargé des missions", name: "Heritier KATANGA MASUASUA", headline: null },
      { role: "Protocole", name: "Tytyne KAKESE LEMANGOL", headline: null },
      { role: "Hôtesse", name: "Florence ILUNGA KAFUKU", headline: null },
      { role: "Huissier", name: "Salomon KUTESHA NGANDI", headline: null },
    ],
  },
];

const StaffCard = ({ member, imageWidth, index }: { member: StaffMember; imageWidth: string; index: number }) => (
  <div className="group rounded-2xl bg-white border border-gray-100 shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-fade-in-up"
    style={{ animationDelay: `${index * 80}ms` }}
  >
    <div className={`relative ${imageWidth} shrink-0 border-r border-gray-100 overflow-hidden`}>
      {member.name ? <StaffPhoto name={member.name} /> : <PlaceholderAvatar />}
    </div>
    <div className="p-5 flex flex-col justify-center flex-1 gap-1">
      <h3 className="font-bold text-gray-900 text-sm leading-snug">{member.role}</h3>
      {member.name ? (
        <p className="text-xs text-drc-blue font-semibold">{member.name}</p>
      ) : (
        <p className="text-xs text-drc-blue font-semibold">{member.headline}</p>
      )}
    </div>
  </div>
);

interface CabinetMember {
  _id: string;
  name: string;
  role?: string;
  image?: string;
}

interface Props {
  cabinetMembers: CabinetMember[];
}

export default function CabinetContent({ cabinetMembers }: Props) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker py-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 animate-fade-in pt-14">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Le <span className="text-drc-blue">Cabinet</span> du Ministre
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300">
              Découvrez l&apos;organisation, les conseillers et l&apos;équipe d&apos;appui technique du Cabinet du Ministre Provincial.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pt-8 animate-fade-in">
          <Link href="/ministere" className="inline-flex items-center gap-2 text-sm font-bold text-drc-blue transition-all duration-200 hover:gap-3 hover:text-drc-blue-dark">
            <span aria-hidden="true">&larr;</span> Retour au Ministère
          </Link>
        </div>

        <section className="mx-auto max-w-6xl px-4 py-10 space-y-16">
          <div className="grid gap-6 md:grid-cols-2 items-start animate-fade-in-up">
            <div className="rounded-3xl bg-white p-8 md:p-12 shadow-md border border-gray-100 h-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-drc-blue pl-4">
                Introduction Institutionnelle
              </h2>
              <div className="text-gray-600 text-lg md:text-xl leading-relaxed md:leading-loose italic">
                <p>
                  Le Cabinet du Ministre Provincial des Infrastructures et Travaux Publics constitue l&apos;organe de conseil politique, technique et stratégique de l&apos;autorité ministérielle. Il a pour rôle principal de coordonner les activités du ministère, d&apos;instruire les dossiers soumis à l&apos;autorité, de concevoir les réformes sectorielles et de veiller à l&apos;exécution rigoureuse des directives gouvernementales au sein de la province du Haut-Katanga.
                </p>
              </div>
            </div>

            <div className="space-y-6 h-full flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-drc-blue pl-4">
                Direction Politique
              </h2>
              <p className="text-sm text-gray-500 max-w-2xl">
                Les autorités de direction qui fixent les orientations stratégiques du cabinet et pilotent son action au quotidien.
              </p>
              <div className="flex flex-col gap-6 flex-1">
                <div className="group rounded-2xl bg-white border border-gray-100 shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-scale-in">
                  <div className="relative w-28 md:w-36 shrink-0 bg-gray-100 border-r border-gray-100 overflow-hidden">
                    <img src="/minstre.png" alt="Jean-Claude SENGA KAFINDO" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Le Ministre Provincial</h3>
                    <p className="text-lg font-bold text-drc-blue mb-1">Jean-Claude SENGA KAFINDO</p>
                  </div>
                </div>

                <div className="group rounded-2xl bg-white border border-gray-100 shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-scale-in" style={{ animationDelay: "100ms" }}>
                  <div className="relative w-28 md:w-36 shrink-0 border-r border-gray-100 overflow-hidden">
                    <StaffPhoto name="Me Jean-Bosco BADIBANGA NGINDU" />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Directeur de Cabinet</h3>
                    <p className="text-base md:text-lg font-bold text-gray-900 mb-1 leading-snug">Me Jean-Bosco BADIBANGA NGINDU</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {cabinetMembers?.length > 0 ? (
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-drc-blue pl-4">
                Membres du Cabinet
              </h2>
              <p className="text-sm text-gray-500 max-w-2xl">
                Les collaborateurs et experts qui composent le Cabinet du Ministre.
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cabinetMembers.map((member, idx) => (
                  <div key={member._id} className="group rounded-2xl bg-white border border-gray-100 shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                    <div className="relative w-24 md:w-28 shrink-0 border-r border-gray-100 overflow-hidden">
                      {member.image ? (
                        <img src={member.image} alt={member.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <PlaceholderAvatar />
                      )}
                    </div>
                    <div className="p-5 flex flex-col justify-center flex-1 gap-1">
                      <h3 className="font-bold text-gray-900 text-sm leading-snug">
                        {member.role || "Membre du Cabinet"}
                      </h3>
                      <p className="text-xs text-drc-blue font-semibold">{member.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            sections.slice(1).map((section, sIdx) => (
              <div key={section.title} className="space-y-6 animate-fade-in-up" style={{ animationDelay: `${sIdx * 100}ms` }}>
                <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-drc-blue pl-4">{section.title}</h2>
                <p className="text-sm text-gray-500 max-w-2xl">{section.subtitle}</p>
                <div className={`grid gap-6 ${section.columns}`}>
                  {section.members.map((member, mIdx) => (
                    <StaffCard key={`${section.title}-${mIdx}`} member={member} imageWidth={section.imageWidth} index={mIdx} />
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
