import { notFound } from "next/navigation";
import { getProjectBySlug, getRelatedProjects } from "@/sanity/lib/queries";
import ProjectDetailClient from "./ProjectDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: `${project.title} | Projets et Réalisations`,
    description: project.excerpt || project.description?.slice(0, 160),
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const related = await getRelatedProjects(slug, project.category);

  return <ProjectDetailClient project={project} related={related} />;
}
