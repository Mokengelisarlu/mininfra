"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { client } from "@/sanity/lib/client";

interface HeaderSettings {
  headerProvince?: string;
  headerTitle?: string;
  headerDepartment1?: string;
  headerDepartment2?: string;
  headerLogo?: { url: string; alt?: string };
  headerBackground?: { url: string; alt?: string };
}

const Header: React.FC = () => {
  const [settings, setSettings] = useState<HeaderSettings | null>(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "settings"][0]{
        headerProvince,
        headerTitle,
        headerDepartment1,
        headerDepartment2,
        "headerLogo": headerLogo{
          "url": asset->url,
          alt
        },
        "headerBackground": headerBackground{
          "url": asset->url,
          alt
        }
      }`)
      .then((data) => setSettings(data))
      .catch(() => {});
  }, []);

  const bgImage =
    settings?.headerBackground?.url || "/images/hero/hero01.jpg";
  const logoSrc =
    settings?.headerLogo?.url || "/images/logo-HK.png";
  const logoAlt =
    settings?.headerLogo?.alt || "Logo";
  const province =
    settings?.headerProvince || "Province du Haut-Katanga";
  const title =
    settings?.headerTitle || "Ministère des Infrastructures";
  const dept1 =
    settings?.headerDepartment1 || "Urbanisme, Habitat, Aménagement du";
  const dept2 =
    settings?.headerDepartment2 || "Territoire & Affaires Foncières";

  return (
    <header
      className="relative flex items-center overflow-hidden bg-cover bg-center bg-no-repeat min-h-[180px] md:min-h-[220px]"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/45" />
      <div className="relative mx-auto flex max-w-7xl items-center px-4 py-4 md:px-8 md:py-6">
        <Link href="/" className="flex flex-col items-center gap-3 text-white md:flex-row md:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/90 p-1 shadow-lg ring-1 ring-white/40 md:h-20 md:w-20">
            <img
              src={logoSrc}
              alt={logoAlt}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden h-20 w-0.5 bg-white/40 md:block md:h-24" />
          <div className="flex flex-col items-start gap-0.5 font-title tracking-tight text-white">
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/80 md:text-[11px]">
              {province}
            </span>
            <span className="text-xl font-bold uppercase leading-tight md:text-2xl">
              {title}
            </span>
            <span className="text-sm font-semibold uppercase leading-snug text-white/90 md:text-base">
              {dept1}
            </span>
            <span className="text-sm font-semibold uppercase leading-snug text-white/90 md:text-base">
              {dept2}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
