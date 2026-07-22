"use client";

import FeaturedVideo from "./FeaturedVideo";
import LatestNews from "./LatestNews";
import { featuredVideo } from "./mock-data";
import type { FeaturedVideoData } from "./mock-data";
import ScrollReveal from "../../ScrollReveal";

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
  const displayVideo = video ?? featuredVideo;
  const displayNews = news ?? [];

  return (
    <section
      className="section-spacing relative overflow-hidden snap-start"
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

      <div className="content-container relative z-10">
        <ScrollReveal>
          <div className="grid items-stretch gap-8 lg:grid-cols-[3fr_2fr]">
            <FeaturedVideo
              youtubeUrl={displayVideo.youtubeUrl}
              title={displayVideo.title}
            />

            {displayNews.length > 0 && <LatestNews articles={displayNews} />}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
