"use client";

import { useEffect, useRef, useState } from "react";
import FeaturedVideo from "./FeaturedVideo";
import LatestNews from "./LatestNews";
import { featuredVideo } from "./mock-data";
import type { FeaturedVideoData } from "./mock-data";

interface NewsArticle {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  category?: string;
  image?: string;
  publishedAt?: string;
}

interface Props {
  video?: FeaturedVideoData;
  news?: NewsArticle[];
}

export default function LatestUpdates({ video, news }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayVideo = video ?? featuredVideo;
  const displayNews = news ?? [];

  return (
    <section
      ref={sectionRef}
      className="section-spacing"
      style={{ background: "linear-gradient(135deg, #0a1a0f 0%, #121314 50%, #0a1a0f 100%)" }}
      aria-label="Dernières mises à jour"
    >
      <div
        className={`content-container transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-[3fr_2fr]">
          <FeaturedVideo
            youtubeUrl={displayVideo.youtubeUrl}
            title={displayVideo.title}
          />

          {displayNews.length > 0 && <LatestNews articles={displayNews} />}
        </div>
      </div>
    </section>
  );
}
