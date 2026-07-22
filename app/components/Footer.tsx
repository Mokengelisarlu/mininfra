"use client";

import React from "react";
import { navLinks as defaultNavLinks } from "@/lib/navLinks";
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.309 17.41z"/>
  </svg>
);

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-1.602.073-2.697.327-3.655 1.286-.959.958-1.213 2.053-1.286 3.655-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.073 1.602.327 2.697 1.286 3.655.958.959 2.053 1.213 3.655 1.286 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.602-.073 2.697-.327 3.655-1.286.958-.959 1.213-2.053 1.286-3.655.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.073-1.602-.327-2.697-1.286-3.655-.959-.958-2.053-1.213-3.655-1.286-1.28-.058-1.68-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z"/>
  </svg>
);

interface FooterProps {
  navLinks?: { label: string; href?: string }[];
}

const Footer: React.FC<FooterProps> = ({ navLinks: navLinksProp }) => {
  const navLinks = navLinksProp || defaultNavLinks;
  return (
    <footer className="bg-canvas-dark text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-[2px]">
                <img
                  src="/images/logo-HK.png"
                  alt="Logo Haut-Katanga"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="typography-caption-sm font-semibold uppercase tracking-widest text-green">
                  Haut-Katanga
                </p>
                <p className="typography-body-sm font-bold uppercase">Ministère ITP</p>
              </div>
            </div>
            <p className="mt-4 typography-body-sm leading-relaxed text-on-dark-mute">
              Construire des infrastructures modernes pour connecter et
              développer les communautés de la République Démocratique du Congo.
            </p>
            <div className="mt-4 flex gap-3">
              {[
                { icon: FacebookIcon, label: "Facebook" },
                { icon: XIcon, label: "X" },
                { icon: InstaIcon, label: "Instagram" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.label === "Facebook" ? "https://web.facebook.com/profile.php?id=61572038103330" : "#"}
                  aria-label={s.label}
                  target={s.label === "Facebook" ? "_blank" : undefined}
                  rel={s.label === "Facebook" ? "noopener noreferrer" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 border border-hairline-dark transition hover:bg-green hover:border-green hover:text-on-dark"
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 typography-body-sm font-bold uppercase tracking-wider text-green">
              Liens Rapides
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href || "#"}
                    className="flex items-center gap-2 typography-body-sm text-on-dark-mute transition hover:text-green"
                  >
                    <ChevronRight size={12} /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 typography-body-sm font-bold uppercase tracking-wider text-green">
              Organismes Affiliés
            </h4>
            <ul className="space-y-2">
              {[
                "Office des Routes (OR)",
                "Office des Voiries et Drainage (OVD)",
                "Régie des Bâtiments",
                "Fonds National d'Entretien Routier",
                "Cellule Infrastructures",
                "Agence Congolaise des Grands Travaux",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-center gap-2 typography-body-sm text-on-dark-mute transition hover:text-green"
                  >
                    <ExternalLink size={11} /> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 typography-body-sm font-bold uppercase tracking-wider text-green">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 typography-body-sm text-on-dark-mute">
                <MapPin size={16} className="mt-0.5 shrink-0 text-green" />
                <span>
                  Avenue Kasavubu, Immeuble du Gouvernorat,
                  <br />
                  Lubumbashi, Haut-Katanga
                </span>
              </li>
              <li className="flex items-center gap-3 typography-body-sm text-on-dark-mute">
                <Phone size={16} className="shrink-0 text-green" />
                +243 810 032 125
              </li>
              <li className="flex items-center gap-3 typography-body-sm text-on-dark-mute">
                <Mail size={16} className="shrink-0 text-green" />
                contact@minitp-rdc.cd
              </li>
              <li className="flex items-center gap-3 typography-body-sm text-on-dark-mute">
                <Clock size={16} className="shrink-0 text-green" />
                Lun - Ven : 8h00 – 16h00
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 typography-caption-sm text-on-dark-mute md:flex-row">
          <p>© 2026 Ministère Provincial ITP. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-on-dark/70">Politique de confidentialité</a>
            <a href="#" className="hover:text-on-dark/70">Mentions légales</a>
            <a href="#" className="hover:text-on-dark/70">Plan du site</a>
          </div>
          <a
            href="https://mokengelisarlu.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-on-dark/70"
          >
            Développé par Mokengeli Sarlu
            <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
