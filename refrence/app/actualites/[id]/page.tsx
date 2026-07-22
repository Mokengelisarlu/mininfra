import { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetailClient from "./ArticleDetailClient";
import { getNewsBySlug, getNewsItems } from "@/sanity/lib/queries";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const news = await getNewsItems();
  return news.map((item: { slug: string }) => ({ id: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = await getNewsBySlug(id);
  if (!article) return { title: "Article non trouvé" };
  return {
    title: `${article.title} - Ministère Provincial ITP Haut-Katanga`,
    description: article.excerpt,
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const article = await getNewsBySlug(id);

  if (!article) notFound();

  return <ArticleDetailClient article={article} />;
}
