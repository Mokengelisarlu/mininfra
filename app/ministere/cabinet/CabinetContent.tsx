"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const PlaceholderAvatar = () => (
  <div className="h-full w-full flex items-center justify-center text-on-dark/30 bg-surface-green-card">
    <svg className="h-full w-full p-3 opacity-60" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  </div>
);

interface CabinetMember {
  _id: string;
  name: string;
  role?: string;
  section: string;
  order?: number;
  image?: string;
}

interface Props {
  cabinetMembers: CabinetMember[];
}

const sectionMeta: Record<string, { title: string; subtitle: string; columns: string; imageWidth: string }> = {
  direction: {
    title: "Direction Politique",
    subtitle: "Les autorités de direction qui fixent les orientations stratégiques du cabinet et pilotent son action au quotidien.",
    columns: "md:grid-cols-2",
    imageWidth: "w-28 md:w-36",
  },
  conseillers: {
    title: "Collège des Conseillers",
    subtitle: "Experts sectoriels chargés d'analyser les aspects techniques, juridiques et logistiques des dossiers ministériels.",
    columns: "md:grid-cols-3",
    imageWidth: "w-24 md:w-28",
  },
  administration: {
    title: "Administration du Cabinet",
    subtitle: "L'équipe administrative assurant le secrétariat, l'agenda et la gestion physique des documents officiels.",
    columns: "sm:grid-cols-3",
    imageWidth: "w-20 md:w-24",
  },
  coordination: {
    title: "Organisation et Coordination",
    subtitle: "Missions de terrain, logistique d'accueil, protocole et gestion logistique quotidienne du Cabinet.",
    columns: "sm:grid-cols-2 lg:grid-cols-4",
    imageWidth: "w-20",
  },
};

const sectionOrder = ["direction", "conseillers", "administration", "coordination"];

export default function CabinetContent({ cabinetMembers }: Props) {
  const grouped = sectionOrder
    .map((key) => ({
      key,
      meta: sectionMeta[key],
      members: cabinetMembers.filter((m) => m.section === key),
    }))
    .filter((g) => g.members.length > 0);

  const directionGroup = grouped.find((g) => g.key === "direction");
  const otherGroups = grouped.filter((g) => g.key !== "direction");

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink">
      <main className="pb-24">
        {/* Hero — dark green */}
        <section className="relative overflow-hidden bg-canvas-green py-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 animate-fade-in pt-14">
            <h1 className="typography-display-lg text-on-dark mb-4">
              Le <span className="text-green">Cabinet</span> du Ministre
            </h1>
            <p className="mx-auto max-w-2xl text-on-dark/70 typography-body-md">
              Découvrez l&apos;organisation, les conseillers et l&apos;équipe
              d&apos;appui technique du Cabinet du Ministre Provincial.
            </p>
          </div>
        </section>

        {/* Back link */}
        <div className="mx-auto max-w-7xl px-4 pt-8 animate-fade-in">
          <Link
            href="/ministere"
            className="inline-flex items-center gap-2 typography-body-sm font-bold text-green transition-all duration-200 hover:gap-3 hover:text-green-pressed"
          >
            <ArrowLeft size={16} />
            Retour au Ministère
          </Link>
        </div>

        <section className="mx-auto max-w-6xl px-4 py-10 space-y-16">
          {/* Top: Intro + Direction Politique side by side */}
          {directionGroup && (
            <div className="grid gap-6 md:grid-cols-2 items-start animate-fade-in-up">
              {/* Left: Introduction */}
              <div className="rounded-2xl bg-white p-8 md:p-12 shadow-md border border-hairline-light h-full">
                <h2 className="typography-heading-lg text-ink mb-6 border-l-4 border-green pl-4">
                  Introduction Institutionnelle
                </h2>
                <div className="typography-body-md text-body-light leading-relaxed italic">
                  <p>
                    Le Cabinet du Ministre Provincial des Infrastructures et
                    Travaux Publics constitue l&apos;organe de conseil politique,
                    technique et stratégique de l&apos;autorité ministérielle. Il a
                    pour rôle principal de coordonner les activités du
                    ministère, d&apos;instruire les dossiers soumis à
                    l&apos;autorité, de concevoir les réformes sectorielles et de
                    veiller à l&apos;exécution rigoureuse des directives
                    gouvernementales au sein de la province du Haut-Katanga.
                  </p>
                </div>
              </div>

              {/* Right: Direction Politique */}
              <div className="space-y-6 h-full flex flex-col">
                <h2 className="typography-heading-lg text-ink border-l-4 border-green pl-4">
                  {directionGroup.meta.title}
                </h2>
                <p className="typography-body-sm text-mute-light max-w-2xl">
                  {directionGroup.meta.subtitle}
                </p>
                <div className="flex flex-col gap-6 flex-1">
                  {directionGroup.members.map((member, idx) => (
                    <DirectionCard key={member._id} member={member} index={idx} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Other sections */}
          {otherGroups.map((group) => (
            <div key={group.key} className="space-y-6 animate-fade-in-up">
              <h2 className="typography-heading-lg text-ink border-l-4 border-green pl-4">
                {group.meta.title}
              </h2>
              <p className="typography-body-sm text-mute-light max-w-2xl">
                {group.meta.subtitle}
              </p>
              <div className={`grid gap-6 ${group.meta.columns}`}>
                {group.members.map((member, mIdx) => (
                  <StaffCard
                    key={member._id}
                    member={member}
                    imageWidth={group.meta.imageWidth}
                    index={mIdx}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function DirectionCard({ member, index }: { member: CabinetMember; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group rounded-2xl bg-white border border-hairline-light shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-scale-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative w-28 md:w-36 shrink-0 bg-surface-soft border-r border-hairline-light overflow-hidden">
        {member.image && !imgError ? (
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <PlaceholderAvatar />
        )}
      </div>
      <div className="p-6 flex flex-col justify-center">
        <h3 className="typography-caption-sm font-bold uppercase tracking-wider text-mute-light">
          {member.role}
        </h3>
        <p className="typography-heading-md text-green mb-1">{member.name}</p>
      </div>
    </div>
  );
}

function StaffCard({
  member,
  imageWidth,
  index,
}: {
  member: CabinetMember;
  imageWidth: string;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group rounded-2xl bg-white border border-hairline-light shadow-sm flex items-stretch overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className={`relative ${imageWidth} shrink-0 border-r border-hairline-light overflow-hidden`}>
        {member.image && !imgError ? (
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <PlaceholderAvatar />
        )}
      </div>
      <div className="p-5 flex flex-col justify-center flex-1 gap-1">
        <h3 className="font-bold text-ink text-sm leading-snug">{member.role}</h3>
        <p className="text-xs text-green font-semibold">{member.name}</p>
      </div>
    </div>
  );
}
