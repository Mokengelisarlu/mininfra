export interface FeaturedVideoData {
  id: string;
  title: string;
  youtubeUrl: string;
}

export interface NewsArticleData {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  publishedAt: string;
  slug: string;
}

export const featuredVideo: FeaturedVideoData = {
  id: "fv-001",
  title: "Ministère des Infrastructures — Présentation",
  youtubeUrl: "https://www.youtube.com/embed/-_EmcG0Oucs",
};

export const latestNews: NewsArticleData[] = [
  {
    id: "news-001",
    title: "Avancement des travaux sur la RN5",
    excerpt:
      "Les travaux de réhabilitation de la route nationale 5 atteignent 72% d'avancement, conformément au calendrier prévu.",
    image: "/images/hero/hero2.jpg",
    category: "Travaux",
    publishedAt: "2026-07-18",
    slug: "avancement-travaux-rn5",
  },
  {
    id: "news-002",
    title: "Nouveau programme de voirie urbaine",
    excerpt:
      "Le Ministère lance un vaste programme de modernisation des voiries dans la ville de Lubumbashi.",
    image: "/images/hero/hero3.jpg",
    category: "Programme",
    publishedAt: "2026-07-14",
    slug: "programme-voirie-urbaine",
  },
  {
    id: "news-003",
    title: "Signature de l'accord pour le désenclavement",
    excerpt:
      "Un accord de coopération Technique a été signé pour le désenclavement des territoires isolés de la province.",
    image: "/images/hero/hero-road.jpg",
    category: "Accord",
    publishedAt: "2026-07-10",
    slug: "accord-desenclavement",
  },
  {
    id: "news-004",
    title: "Revue de presse — Projets structurants",
    excerpt:
      "Retour sur les projets structurants du trimestre et leur impact sur le développement provincial.",
    image: "/images/hero/news-road.jpg",
    category: "Médias",
    publishedAt: "2026-07-06",
    slug: "revue-presse-projets-structurants",
  },
];
