import { notFound } from "next/navigation";
import { getNewsBySlug } from "@/sanity/lib/queries";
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
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  return <ArticleDetailClient article={article} />;
}
