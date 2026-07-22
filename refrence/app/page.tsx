import { Footer } from "./components";
import { getNewsItems, getHeroSlides, getProjects } from "@/sanity/lib/queries";
import {
  HeroSlider,
  MotDuMinistre,
  RealisationsProjets,
  ServicesMediaGrid,
  CtaBanner,
  ScrollToTop,
} from "./sections";

export default async function Home() {
  const [newsItems, heroSlides, projects] = await Promise.all([
    getNewsItems(),
    getHeroSlides(),
    getProjects(),
  ]);

  const latestNews = newsItems.slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <HeroSlider slides={heroSlides} />
      <MotDuMinistre />
      <RealisationsProjets projects={projects} />
      <ServicesMediaGrid latestNews={latestNews} />
      <CtaBanner />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
