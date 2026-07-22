"use client";

import { Shield, Search, X, Menu, Phone, Mail, Clock } from "lucide-react";
import React from "react";
import Link from "next/link";

interface HeaderProps {
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.309 17.41z"/>
  </svg>
);

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-1.602.073-2.697.327-3.655 1.286-.959.958-1.213 2.053-1.286 3.655-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.073 1.602.327 2.697 1.286 3.655.958.959 2.053 1.213 3.655 1.286 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.602-.073 2.697-.327 3.655-1.286.958-.959 1.213-2.053 1.286-3.655.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.073-1.602-.327-2.697-1.286-3.655-.959-.958-2.053-1.213-3.655-1.286-1.28-.058-1.68-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const Header: React.FC<HeaderProps> = ({
  searchOpen,
  setSearchOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  return (
    <>
      <header 
        className="border-b border-green-100 shadow-sm relative overflow-hidden"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.305-.073.598-.16.89-.255-5.782-1.872-11.434-3.692-11.434-9.745 0-5.006 5.139-10 12.728-10 8.578 0 13.727 5.006 13.727 10 0 5.986-5.59 7.842-11.311 9.715.3.097.599.186.898.27 5.86-1.92 11.51-3.793 11.51-9.985 0-5.321-5.385-10-13.116-10-8.23 0-13.316 4.679-13.316 10 0 6.275 5.72 8.163 11.642 10.035zm-21.184 0c.305-.073.598-.16.89-.255-5.782-1.872-11.434-3.692-11.434-9.745 0-5.006 5.139-10 12.728-10 8.578 0 13.727 5.006 13.727 10 0 5.986-5.59 7.842-11.311 9.715.3.097.599.186.898.27 5.86-1.92 11.51-3.793 11.51-9.985 0-5.321-5.385-10-13.116-10-8.23 0-13.316 4.679-13.316 10 0 6.275 5.72 8.163 11.642 10.035zM73.54 20c.305-.073.598-.16.89-.255-5.782-1.872-11.434-3.692-11.434-9.745 0-5.006 5.139-10 12.728-10 8.578 0 13.727 5.006 13.727 10 0 5.986-5.59 7.842-11.311 9.715.3.097.599.186.898.27 5.86-1.92 11.51-3.793 11.51-9.985 0-5.321-5.385-10-13.116-10-8.23 0-13.316 4.679-13.316 10 0 6.275 5.72 8.163 11.642 10.035z' fill='%23008751' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E\"), linear-gradient(to right, #f2fbf5, #ffffff)"
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:py-6 relative z-10">
          {/* Logo + Name */}
          <Link href="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
            <div className="h-20 w-20 md:h-24 md:w-24 shrink-0 overflow-hidden rounded-full bg-white shadow-sm p-0.5 border border-green-100">
              <img
                src="/images/logo-HK.png"
                alt="Logo Haut-Katanga"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col font-title tracking-tight text-drc-blue">
              <span className="text-[10px] md:text-[13.5px] tracking-[0.12em] md:tracking-[0.18em] uppercase font-bold leading-none mb-1 md:mb-1.5 text-drc-blue">
                Ministere Provinciale
              </span>
              <span className="text-[15px] md:text-[27px] uppercase font-black leading-[0.85] mb-2 tracking-tighter text-drc-blue">
                Des Infrastructures
              </span>
              <span className="text-[10px] md:text-[14px] uppercase font-medium leading-tight text-drc-blue">
                Urbanisme, Habitat, Amenagement du
              </span>
              <span className="text-[10px] md:text-[14px] uppercase font-medium leading-tight text-drc-blue">
                Territoire & Affaires Foncieres
              </span>
            </div>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              {searchOpen ? (
                <div className="flex items-center rounded-full bg-white ring-1 ring-gray-200 shadow-sm">
                  <input
                    type="text"
                    placeholder="Rechercher…"
                    className="w-56 bg-transparent px-4 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="pr-3 text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-gray-600 ring-1 ring-gray-200 transition hover:bg-gray-50 hover:text-gray-900 shadow-sm"
                >
                  <Search size={15} />
                  <span>Rechercher</span>
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              className="text-gray-900 lg:hidden rounded-lg bg-white p-2 shadow-sm ring-1 ring-gray-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
