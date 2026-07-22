"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import Link from "next/link";
import { 
  FileText, 
  Image as ImageIcon, 
  File, 
  Download,
  BookOpen,
  FolderOpen
} from "lucide-react";

interface DocumentItem {
  _id: string;
  title: string;
  description?: string;
  type?: string;
  category?: string;
  fileUrl?: string;
}

interface Props {
  documents: DocumentItem[];
}

export default function DocumentsContent({ documents }: Props) {
  const [activeCategory, setActiveCategory] = useState<DocumentItem["category"] | "tous">("tous");

  const filteredDocs = activeCategory === "tous" 
    ? documents 
    : documents.filter(doc => doc.category === activeCategory);

  const renderIcon = (type?: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="text-red-500" size={24} />;
      case "image":
        return <ImageIcon className="text-blue-500" size={24} />;
      case "doc":
        return <File className="text-blue-600" size={24} />;
      default:
        return <FileText className="text-gray-500" size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-drc-blue-darker pt-28 pb-24 text-center text-white">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 flex flex-col items-center">
            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-white/10 p-3 backdrop-blur-md">
              <FolderOpen size={32} className="text-white" />
            </div>
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4 font-title">
              Centre <span className="text-drc-blue">Documentaire</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-300 font-medium tracking-wide">
              MINISTÈRE PROVINCIAL DES ITP
            </p>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="mx-auto max-w-7xl px-4 mt-8">
          <div className="rounded-3xl bg-white p-8 md:p-10 shadow-lg border border-gray-100/80 text-center max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
              Documents Officiels
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Le centre documentaire regroupe l'ensemble des publications officielles du ministère. Vous y trouverez les rapports annuels, circulaires administratives, formulaires téléchargeables ainsi que les communiqués officiels, mis à la disposition du public et des professionnels.
            </p>
          </div>
        </section>

        {/* Organisation par Catégories */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          {/* Filters */}
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            <button 
              onClick={() => setActiveCategory("tous")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeCategory === "tous" 
                  ? "bg-drc-blue text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Tous les documents
            </button>
            <button 
              onClick={() => setActiveCategory("rapports")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeCategory === "rapports" 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Rapports Annuels
            </button>
            <button 
              onClick={() => setActiveCategory("circulaires")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeCategory === "circulaires" 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Circulaires
            </button>
            <button 
              onClick={() => setActiveCategory("formulaires")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeCategory === "formulaires" 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Formulaires & Admin
            </button>
            <button 
              onClick={() => setActiveCategory("communiques")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
                activeCategory === "communiques" 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              Communiqués
            </button>
          </div>

          {/* Documents List */}
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            {filteredDocs.map((doc) => (
              <div 
                key={doc._id} 
                className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shrink-0">
                    {renderIcon(doc.type)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 leading-snug mb-1">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {doc.description}
                    </p>
                    <span className="inline-block mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-0.5 rounded-md">
                      {doc.category}
                    </span>
                  </div>
                </div>
                
                <div className="ml-4 shrink-0 border-l border-gray-100 pl-4">
                  <a 
                    href={doc.fileUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-600 hover:bg-drc-blue hover:text-white transition-colors"
                    title="Télécharger le document"
                  >
                    <Download size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredDocs.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 mt-4">
              <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">Aucun document disponible dans cette catégorie.</p>
            </div>
          )}
        </section>

      </main>

      <Footer />
    </div>
  );
}
