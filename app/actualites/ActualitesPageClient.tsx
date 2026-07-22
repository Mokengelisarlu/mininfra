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
  slug?: { current: string };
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

        {/* Search and Filters Bar */}
        <section className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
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

        <div className="mx-auto max-w-7xl px-4 mt-8">
          
          {/* Featured three-column hero (left text, center image, right stacked teasers) */}
          {activeCategory === "Tout" && !searchQuery && featured && (
            <div className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left column: headline + excerpt (narrow) */}
                <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="inline-block rounded-full bg-drc-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-drc-blue">À la une</span>
                  </div>
                  <Link href={`/actualites/${featured.slug?.current || featured._id}`}>
                    <h2 className="text-xl md:text-2xl font-bold leading-snug text-gray-900 mb-4">
                      {featured.title}
                    </h2>
                  </Link>
                  <p className="text-sm md:text-base text-gray-600 mb-6">{featured.excerpt}</p>
                  <div className="text-sm text-gray-500">
                    <span className="mr-3">{featured.date}</span>
                    <span className="text-drc-blue">{featured.category}</span>
                  </div>
                </div>

                {/* Center column: large image */}
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <Link href={`/actualites/${featured.slug?.current || featured._id}`} className="block overflow-hidden rounded-lg">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      loading="lazy"
                      className="w-full h-[320px] md:h-[420px] lg:h-[520px] object-cover rounded-lg shadow-lg transition-transform duration-700 hover:scale-105"
                    />
                  </Link>
                </div>

                {/* Right column: two stacked small teasers */}
                <div className="lg:col-span-3 order-3 flex flex-col gap-6">
                  {newsItems.filter(n => !n.isFeatured).slice(0,2).map((item) => (
                    <Link key={item._id} href={`/actualites/${item.slug?.current || item._id}`} className="group flex gap-4 items-start">
                      <div className="w-24 h-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                        <img loading="lazy" src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-gray-900 group-hover:text-drc-blue">{item.title}</h3>
                        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{item.excerpt}</p>
                        <div className="text-xs text-gray-400 mt-2">{item.date}</div>
                      </div>
                    </Link>
                  ))}
                  <div className="mt-auto hidden lg:block">
                    <div className="border-l-4 border-gray-100 pl-4">
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Publicité</div>
                      <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400">Annonce</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* News list with sidebar (main content + right column) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="grid gap-8 sm:grid-cols-2">
                {filteredNews.filter(n => (activeCategory !== "Tout" || searchQuery || !n.isFeatured)).map((news) => (
                  <div 
                    key={news._id} 
                    className="flex flex-col group rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl"
                  >
                    <Link href={`/actualites/${news.slug?.current || news._id}`} className="relative h-56 overflow-hidden block">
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
                      <Link href={`/actualites/${news.slug?.current || news._id}`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-drc-blue transition-colors line-clamp-2 leading-snug">
                          {news.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 line-clamp-3 mb-6 flex-1">
                        {news.excerpt}
                      </p>
                      <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                        <Link href={`/actualites/${news.slug?.current || news._id}`} className="flex items-center gap-1 text-sm font-bold text-drc-blue">
                          Voir plus <ArrowUpRight size={14} />
                        </Link>
                        <button className="text-gray-400 hover:text-drc-blue transition"><Share2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-gray-100 rounded-2xl p-4">
                <h4 className="text-sm font-bold text-gray-900 mb-3">À ne pas manquer</h4>
                <ul className="space-y-3">
                  {newsItems.filter(n => !n.isFeatured).slice(2,7).map((item) => (
                    <li key={item._id}>
                      <Link href={`/actualites/${item.slug?.current || item._id}`} className="flex items-start gap-3">
                        <div className="w-16 h-12 overflow-hidden rounded-md bg-gray-100">
                          <img loading="lazy" src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="text-sm font-semibold text-gray-900 leading-snug">{item.title}</h5>
                          <div className="text-xs text-gray-400 mt-1">{item.date}</div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden lg:block bg-gray-100 rounded-2xl h-52 flex items-center justify-center text-gray-400">Espace publicitaire</div>

              <div className="bg-white border border-gray-100 rounded-2xl p-4">
                <h4 className="text-sm font-bold text-gray-900 mb-3">Catégories</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button key={c} onClick={() => setActiveCategory(c)} className={`text-xs px-3 py-1 rounded-full ${activeCategory===c? 'bg-drc-blue text-white':'bg-gray-100 text-gray-700'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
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
