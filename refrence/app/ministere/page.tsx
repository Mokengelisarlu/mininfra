import { Metadata } from "next";
import MinisterePageContent from "./MinisterePageContent";

export const metadata: Metadata = {
  title: "Le Ministère - Ministère Provincial ITP Haut-Katanga",
  description: "Découvrez la structure institutionnelle du Ministère Provincial des Infrastructures, Urbanisme et Habitat, Aménagement du Territoire et Affaires Foncières du Haut-Katanga.",
};

export default function Page() {
  return <MinisterePageContent />;
}
