import { Metadata } from "next";
import ServicesRattachesContent from "./ServicesRattachesContent";
import { getTechnicalOrgs, getProvincialDivisions, getCtiOffices, getCadastreOffices } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Les Services Rattachés - Ministère Provincial ITP Haut-Katanga",
  description: "Découvrez les offices provinciaux, équipes techniques et directions spécialisées rattachés au Ministère Provincial.",
};

export default async function Page() {
  const [technicalOrgs, provincialDivisions, ctiOffices, cadastreOffices] = await Promise.all([
    getTechnicalOrgs(),
    getProvincialDivisions(),
    getCtiOffices(),
    getCadastreOffices(),
  ]);

  return (
    <ServicesRattachesContent
      technicalOrgs={technicalOrgs}
      provincialDivisions={provincialDivisions}
      ctiOffices={ctiOffices}
      cadastreOffices={cadastreOffices}
    />
  );
}
