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
      className="section-spacing relative overflow-hidden"
      aria-label="Dernières mises à jour"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy"
          src="/images/hero/hero01.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Dark green overlay */}
      <div className="absolute inset-0 z-[1] bg-[#0d3b1f]/85" />

      <div
        className={`content-container relative z-10 transition-all duration-700 ${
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
