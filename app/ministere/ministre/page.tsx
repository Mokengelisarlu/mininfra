import MinistrePageClient from "./MinistrePageClient";
import { getMinisters } from "@/sanity/lib/queries";

export const metadata = {
  title: "Le Ministre - Ministère Provincial ITP Haut-Katanga",
  description: "Présentation de Jean-Claude SENGA KAFINDO, Ministre Provincial des Infrastructures et Travaux Publics.",
};

export default async function MinistrePage() {
  const ministers = await getMinisters();
  return <MinistrePageClient ministers={ministers} />;
}
