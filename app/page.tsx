import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import type { PortableTextBlock } from "@portabletext/react";
import LatestUpdates from "./components/Hero";
import MotDuMinistre from "./components/Editorial";
import RealisationsProjets from "./components/Realisations";
import Blog from "./components/Blog";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const PROJECTS_QUERY = defineQuery(
  `*[_type == "project"] | order(publishedAt desc)[0...15]{
    _id,
    title,
    slug,
    excerpt,
    description,
    category,
    location,
    "image": mainImage.asset->url,
    status,
    progress
  }`
);

const POSTS_QUERY = defineQuery(
  `*[_type == "post"] | order(publishedAt desc)[0...8]{
    _id,
    title,
    slug,
    excerpt,
    category,
    type,
    "image": mainImage.asset->url,
    publishedAt,
    readTime,
    isFeatured,
    videoUrl,
    author->{
      name
    }
  }`
);

const SETTINGS_QUERY = defineQuery(
  `*[_type == "settings"][0]{
    editorialTitle,
    editorialQuote,
    editorialBody,
    editorialMinisterName,
    editorialMinisterTitle,
    editorialCtaLabel,
    editorialCtaLink,
    "editorialPortrait": editorialPortrait{
      "url": asset->url,
      alt
    }
  }`
);

interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  description?: string;
  category?: string;
  location?: string;
  image?: string;
  status?: string;
  progress?: number;
}

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  category?: string;
  type?: string;
  image?: string;
  publishedAt?: string;
  readTime?: string;
  isFeatured?: boolean;
  videoUrl?: string;
  author?: { name: string };
}

interface Settings {
  editorialTitle?: string | null;
  editorialQuote?: string | null;
  editorialBody?: PortableTextBlock[] | null;
  editorialMinisterName?: string | null;
  editorialMinisterTitle?: string | null;
  editorialCtaLabel?: string | null;
  editorialCtaLink?: string | null;
  editorialPortrait?: { url: string; alt?: string } | null;
}

export default async function Home() {
  const [projectsResult, postsResult, settingsResult] = await Promise.all([
    sanityFetch({ query: PROJECTS_QUERY }),
    sanityFetch({ query: POSTS_QUERY }),
    sanityFetch({ query: SETTINGS_QUERY }),
  ]);

  const projects = (projectsResult.data || []) as Project[];
  const posts = (postsResult.data || []) as Post[];
  const settings = (settingsResult.data || {}) as Settings;

  return (
    <div className="min-h-screen bg-canvas-light font-body text-ink snap-y snap-proximity scroll-p-20">
      <LatestUpdates news={posts.slice(0, 3)} />
      <MotDuMinistre
        portrait={settings.editorialPortrait}
        quote={settings.editorialQuote}
        body={settings.editorialBody}
        ministerName={settings.editorialMinisterName}
        ministerTitle={settings.editorialMinisterTitle}
        sectionTitle={settings.editorialTitle}
      />
      <RealisationsProjets
        projects={projects.map((p) => ({
          _id: p._id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          description: p.description,
          image: p.image,
          location: p.location,
          status: p.status,
          progress: p.progress,
        }))}
      />
      <Blog posts={posts} />
      <CtaBanner />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
