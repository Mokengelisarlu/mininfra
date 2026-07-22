"use client";

import React from "react";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <main className="mx-auto max-w-7xl px-4 py-20">
        <div className="rounded-3xl bg-gray-50 border-2 border-dashed border-gray-200 p-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-gray-500">Cette page est en cours de construction.</p>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-10 text-center text-sm border-t border-white/5">
        <p>© 2026 Ministère Provincial ITP - Haut-Katanga</p>
      </footer>
    </div>
  );
}
