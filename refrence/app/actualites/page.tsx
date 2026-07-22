import ActualitesPageClient from "./ActualitesPageClient";
import { getNewsItems } from "@/sanity/lib/queries";

export const metadata = {
  title: "Actualités - Ministère Provincial ITP Haut-Katanga",
  description: "Retrouvez toutes les actualités, communiqués et informations du ministère.",
};

export default async function ActualitesPage() {
  const newsItems = await getNewsItems();
  return <ActualitesPageClient newsItems={newsItems} />;
}
