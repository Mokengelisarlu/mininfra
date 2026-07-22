import { Metadata } from "next";
import CabinetContent from "./CabinetContent";
import { getCabinetMembers } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Le Cabinet - Ministère Provincial ITP Haut-Katanga",
  description: "Découvrez l'organisation, les conseillers et l'équipe d'appui technique du Cabinet du Ministre Provincial.",
};

export default async function Page() {
  const cabinetMembers = await getCabinetMembers();
  return <CabinetContent cabinetMembers={cabinetMembers} />;
}
