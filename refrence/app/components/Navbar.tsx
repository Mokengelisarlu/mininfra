"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { navLinks as defaultNavLinks } from "@/lib/navLinks";

interface NavItem {
  label: string;
  href?: string;
  subItems?: { label: string; href: string }[];
}

interface NavbarProps {
  navLinks?: NavItem[];
  activeNav?: string;
  setActiveNav?: (link: string) => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
  floating?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({
  navLinks: navLinksProp,
  activeNav: activeNavProp,
  setActiveNav: setActiveNavProp,
  mobileMenuOpen: mobileMenuOpenProp,
  setMobileMenuOpen: setMobileMenuOpenProp,
  floating,
}) => {
  const navLinks = navLinksProp || defaultNavLinks;
  const [internalActiveNav, setInternalActiveNav] = useState("");
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const activeNav = activeNavProp ?? internalActiveNav;
  const setActiveNav = setActiveNavProp || setInternalActiveNav;
  const mobileMenuOpen = mobileMenuOpenProp ?? internalMobileOpen;
  const setMobileMenuOpen = setMobileMenuOpenProp || setInternalMobileOpen;
  const pathname = usePathname();
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  const toggleMobileSubmenu = (label: string) => {
    setExpandedMobileMenu(expandedMobileMenu === label ? null : label);
  };

  const isActive = (item: NavItem) => {
    if (item.href === pathname) return true;
    if (item.subItems?.some(sub => sub.href === pathname)) return true;
    return false;
  };

  return (
    <nav className={
      floating
        ? "fixed left-1/2 top-0 z-50 mt-4 w-[calc(100%-2rem)] -translate-x-1/2 rounded-xl border border-drc-blue-dark bg-white shadow-lg shadow-gray-200/50 md:w-[calc(100%-4rem)] max-w-[1450px]"
        : "fixed top-0 z-50 border-b border-drc-blue-dark bg-white shadow-sm"
    }>
      {/* Desktop nav */}
      <div className="mx-auto flex max-w-7xl items-center px-4">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`ml-auto flex items-center gap-2 rounded-lg p-2 transition lg:hidden ${
            floating
              ? "text-drc-blue hover:text-drc-blue-dark"
              : "text-drc-blue hover:text-drc-blue-dark"
          }`}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <ul className="hidden items-center gap-1 lg:flex lg:mx-auto">
          {navLinks.map((link) => (
            <li key={link.label} className="group relative">
              {link.subItems ? (
                // Multi-level Dropdown Trigger
                <div className="flex items-center">
                  <span
                    className={`relative flex items-center gap-1 cursor-default px-4 py-7 text-sm font-medium transition ${
                      isActive(link)
                        ? floating ? "text-drc-blue" : "text-drc-blue"
                        : floating ? "text-drc-blue/70 group-hover:text-drc-blue" : "text-drc-blue group-hover:text-drc-blue-dark"
                    }`}
                  >
                    {link.label}
                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                    {isActive(link) && (
                      <span className={`absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-drc-blue`} />
                    )}
                  </span>
                  
                  {/* Dropdown Menu */}
                  <div className="invisible absolute left-0 top-full min-w-[220px] translate-y-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className={`mt-1 overflow-hidden rounded-xl py-2 shadow-xl ${
                      floating
                        ? "border border-gray-100 bg-white ring-1 ring-black/5"
                        : "border border-gray-100 bg-white ring-1 ring-black/5"
                    }`}>
                      {link.subItems.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className={`flex w-full items-center px-4 py-2.5 text-left text-sm font-medium transition ${
                            pathname === sub.href
                              ? "text-drc-blue bg-green-50/50"
                              : "text-drc-blue/70 hover:text-drc-blue-dark hover:bg-gray-50"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Standard Link
                <Link
                  href={link.href || "#"}
                  className={`relative px-4 py-7 text-sm font-medium transition ${
                    pathname === link.href
                      ? "text-drc-blue"
                      : floating ? "text-drc-blue/70 hover:text-drc-blue" : "text-drc-blue hover:text-drc-blue-dark"
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className={`absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-drc-blue`} />
                  )}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className={`border-t lg:hidden ${
          "border-gray-100 bg-white"
        }`}>
          <ul className="divide-y divide-gray-100">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.subItems ? (
                  <div className="flex flex-col">
                    <button
                      onClick={() => toggleMobileSubmenu(link.label)}
                      className={`flex w-full items-center justify-between px-5 py-5 text-sm font-medium ${
                        isActive(link) || expandedMobileMenu === link.label
                          ? "bg-green-50 text-drc-blue"
                          : "text-drc-blue"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          expandedMobileMenu === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expandedMobileMenu === link.label && (
                      <div className="py-1 bg-gray-50">
                        {link.subItems.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex w-full items-center px-8 py-2.5 text-sm font-medium transition ${
                              pathname === sub.href
                                ? "text-drc-blue"
                                : "text-drc-blue/70 hover:text-drc-blue-dark"
                            }`}
                          >
                            <ChevronRight size={14} className="mr-2 opacity-50" />
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href || "#"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex w-full items-center justify-between px-5 py-5 text-sm font-medium ${
                      pathname === link.href
                        ? "bg-green-50 text-drc-blue"
                        : "text-drc-blue"
                    }`}
                  >
                    {link.label}
                    <ChevronRight size={16} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
