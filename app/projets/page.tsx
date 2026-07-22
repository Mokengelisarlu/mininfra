import ProjetsContent from "./ProjetsContent";
import { getProjects } from "@/sanity/lib/queries";

export const metadata = {
  title: "Projets et Réalisations | Ministère des ITP",
  description: "Suivi des chantiers, projets d'infrastructures et aménagements supervisés par le Ministère provincial.",
};

export default async function ProjetsPage() {
  const projects = await getProjects();
  return <ProjetsContent projects={projects} />;
}
