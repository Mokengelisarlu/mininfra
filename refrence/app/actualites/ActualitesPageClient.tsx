"use client";

import React, { useState, useCallback } from "react";
import { Footer } from "@/app/components";
import { 
  Search, 
  Calendar, 
  Clock, 
  Play, 
  ChevronRight,
  ChevronLeft,
  Filter, 
  ArrowUpRight,
  TrendingUp,
  Share2
} from "lucide-react";
import Link from "next/link";

interface NewsItem {
  _id: string;
  title: string;
  excerpt?: string;
  category?: string;
  type?: string;
  image?: string;
  date?: string;
  readTime?: string;
  isFeatured?: boolean;
  slug?: string;
}

interface Props {
  newsItems: NewsItem[];
}

const galleryImages = [
  { img: "/images/Gallery/gallery-01.jpg", title: "Infrastructure et développement" },
  { img: "/images/Gallery/gallery-02.jpg", title: "Chantier de modernisation" },
  { img: "/images/Gallery/gallery-03.jpg", title: "Réseau routier provincial" },
  { img: "/images/Gallery/gallery-04.jpg", title: "Construction de ponts" },
  { img: "/images/Gallery/gallery-05.jpg", title: "Aménagement urbain" },
  { img: "/images/Gallery/gallery-06.jpg", title: "Projets de génie civil" },
  { img: "/images/Gallery/gallery-07.jpg", title: "Maintenance des infrastructures" },
  { img: "/images/Gallery/gallery-08.jpg", title: "Vision de développement" },
  { img: "/images/Gallery/gallery-09.jpg", title: "Équipements publics" },
  { img: "/images/Gallery/gallery-10.jpg", title: "Infrastructures routières" },
  { img: "/images/Gallery/gallery-11.jpg", title: "Travaux de terrassement" },
  { img: "/images/Gallery/gallery-12.jpg", title: "Bâtiments publics" },
  { img: "/images/Gallery/gallery-13.jpg", title: "Sécurité routière" },
  { img: "/images/Gallery/gallery-14.jpg", title: "Éclairage public" },
  { img: "/images/Gallery/gallery-15.jpg", title: "Désenclavement des territoires" },
];

const categories = ["Tout", "Vidéos", "Routes", "Ponts", "Communiqués", "Bâtiments", "Télécoms"];

export default function ActualitesPageClient({ newsItems }: Props) {
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");
  const [galleryPage, setGalleryPage] = useState(0);

  const itemsPerPage = 5;
  const galleryPages = Math.ceil(galleryImages.length / itemsPerPage);
  const currentGalleryItems = galleryImages.slice(
    galleryPage * itemsPerPage,
    (galleryPage + 1) * itemsPerPage
  );

  const nextGalleryPage = useCallback(() => {
    setGalleryPage((p) => (p + 1) % galleryPages);
  }, [galleryPages]);

  const prevGalleryPage = useCallback(() => {
    setGalleryPage((p) => (p - 1 + galleryPages) % galleryPages);
  }, [galleryPages]);

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = activeCategory === "Tout" || item.category === activeCategory;
    const matchesSearch = (item.title?.toLowerCase() || "").includes(searchQuery.toLowerCase()) || 
                         (item.excerpt?.toLowerCase() || "").includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = newsItems.find(item => item.isFeatured);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <main className="bg-gray-50 pb-20">
        
        {/* Page Header */}
        <section 
          className="pt-24 pb-16 text-white text-center relative overflow-hidden border-b border-white/5"
          style={{
            backgroundImage: 'url(/bgpattern.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#111827'
          }}
        >
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 mx-auto max-w-7xl px-4">
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl mb-4">
              L&apos;actualité du <span className="text-drc-blue">Ministère</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-400">
              Restez informé de tous les projets, chantiers et décisions officielles du Ministère Provincial des Infrastructures.
            </p>
          </div>
        </section>

        {/* Search and Filters Bar */}
        <section className="sticky top-[64px] z-20 bg-white border-b border-gray-200 shadow-sm">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
              
              {/* Category Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                <Filter size={18} className="text-gray-400 shrink-0 mr-2" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      activeCategory === cat
                        ? "bg-drc-blue text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Local Search */}
              <div className="relative md:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Filtrer les actualités..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all"
                />
              </div>

            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 mt-0">
          
          {/* Featured News Hero */}
          {activeCategory === "Tout" && !searchQuery && featured && (
            <div className="group relative mb-16 overflow-hidden rounded-[2.5rem] bg-white shadow-2xl transition hover:shadow-drc-blue/10">
              <div className="grid lg:grid-cols-2">
                <Link href={`/actualites/${featured.slug || featured._id}`} className="relative h-[300px] lg:h-[500px] overflow-hidden block">
                  <img 
                    src={featured.image} 
                    alt={featured.title} 
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-6 top-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-drc-blue px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-drc-blue/20">
                      <TrendingUp size={14} /> À la une
                    </span>
                  </div>
                </Link>
                <div className="flex flex-col justify-center p-8 lg:p-16">
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                    <span className="text-drc-blue">{featured.category}</span>
                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1"><Calendar size={14} /> {featured.date}</span>
                  </div>
                  <Link href={`/actualites/${featured.slug || featured._id}`}>
                    <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl mb-6 group-hover:text-drc-blue transition">
                      {featured.title}
                    </h2>
                  </Link>
                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                    <Link href={`/actualites/${featured.slug || featured._id}`} className="flex items-center gap-2 font-bold text-drc-blue hover:gap-4 transition-all">
                      Lire la suite <ChevronRight size={18} />
                    </Link>
                    <div className="flex gap-4">
                      <button className="p-2 text-gray-400 hover:text-drc-blue transition"><Share2 size={18} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* News Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNews.filter(n => (activeCategory !== "Tout" || searchQuery || !n.isFeatured)).map((news) => (
              <div 
                key={news._id} 
                className="flex flex-col group rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <Link href={`/actualites/${news.slug || news._id}`} className="relative h-56 overflow-hidden block">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                  
                  {news.category && (
                    <div className="absolute left-4 top-4">
                      <span className="rounded-lg bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-drc-blue shadow-sm">
                        {news.category}
                      </span>
                    </div>
                  )}

                  {news.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-drc-blue text-white shadow-xl transform transition group-hover:scale-110">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                    {news.date && <span className="flex items-center gap-1"><Calendar size={12} /> {news.date}</span>}
                    {news.date && news.readTime && <span className="h-1 w-1 rounded-full bg-gray-300" />}
                    {news.readTime && <span className="flex items-center gap-1"><Clock size={12} /> {news.readTime}</span>}
                  </div>
                  <Link href={`/actualites/${news.slug || news._id}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-drc-blue transition-colors line-clamp-2 leading-snug">
                      {news.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-500 line-clamp-3 mb-6 flex-1">
                    {news.excerpt}
                  </p>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                    <Link href={`/actualites/${news.slug || news._id}`} className="flex items-center gap-1 text-sm font-bold text-drc-blue">
                      Voir plus <ArrowUpRight size={14} />
                    </Link>
                    <button className="text-gray-400 hover:text-drc-blue transition"><Share2 size={16} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="py-20 text-center">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400 mb-6">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Aucun résultat trouvé</h3>
              <p className="mt-2 text-gray-500">Essayez d&apos;ajuster vos filtres ou votre recherche.</p>
              <button 
                onClick={() => {setActiveCategory("Tout"); setSearchQuery("");}}
                className="mt-6 font-bold text-drc-blue hover:underline"
              >
                Réinitialiser tout
              </button>
            </div>
          )}

          {/* Photo Gallery Section */}
          <div className="w-full bg-gray-50 py-16 px-0 mt-20">
            <div className="mb-8 px-4 md:px-8 lg:px-12">
              <span className="mb-2 inline-block rounded-full bg-drc-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-drc-blue">
                Photos &amp; Vidéos
              </span>
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-bold text-gray-900">
                  Galerie Média
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevGalleryPage}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:bg-drc-blue hover:text-white hover:border-drc-blue"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: galleryPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryPage(i)}
                        className={`h-2 w-2 rounded-full transition ${
                          i === galleryPage ? "bg-drc-blue w-8" : "bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={nextGalleryPage}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:bg-drc-blue hover:text-white hover:border-drc-blue"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <div className="px-4 md:px-8 lg:px-12">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {currentGalleryItems.map((item, i) => {
                    let colSpan = "col-span-1";
                    let rowSpan = "row-span-1";
                    
                    if (i === 0) {
                      colSpan = "sm:col-span-2 col-span-2";
                      rowSpan = "sm:row-span-2 row-span-1";
                    } else {
                      colSpan = "sm:col-span-2 col-span-1";
                      rowSpan = "row-span-1";
                    }
                    
                    return (
                      <div
                        key={i}
                        className={`${colSpan} ${rowSpan} group relative overflow-hidden rounded-2xl bg-gray-100 cursor-pointer transition-all duration-500 animate-fadeIn`}
                      >
                        <div className="relative h-full w-full min-h-40 sm:min-h-56">
                          <img
                            src={item.img}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-60" />
                        
                        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <p className="text-sm font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
