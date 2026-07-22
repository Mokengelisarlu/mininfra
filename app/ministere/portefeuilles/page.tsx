import { Metadata } from "next";
import PortefeuillesContent from "./PortefeuillesContent";
import { getPortefeuilles } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Les Portefeuilles - Ministère Provincial ITP Haut-Katanga",
  description: "Découvrez les portefeuilles et secteurs clés gérés par le Ministère Provincial des Infrastructures et Travaux Publics.",
};

export default async function Page() {
  const portefeuilles = await getPortefeuilles();
  return <PortefeuillesContent portefeuilles={portefeuilles} />;
}
