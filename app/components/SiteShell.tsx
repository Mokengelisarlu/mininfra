"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Accueil");

  return (
    <>
      <Navbar
        floating
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />
      {children}
    </>
  );
}
