import { notFound } from "next/navigation";
import { getNewsBySlug, getNewsItems } from "@/sanity/lib/queries";
import ArticleDetailClient from "./ArticleDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: `${article.title} | Actualités`,
    description: article.excerpt?.slice(0, 160),
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [article, newsItems] = await Promise.all([getNewsBySlug(slug), getNewsItems()]);
  if (!article) notFound();

  const sidebarItems = newsItems.filter((n: any) => !n.isFeatured).slice(2, 7);

  return <ArticleDetailClient article={article} sidebarItems={sidebarItems} />;
}
