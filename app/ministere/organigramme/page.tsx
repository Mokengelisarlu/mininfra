import { Metadata } from "next";
import OrganigrammeContent from "./OrganigrammeContent";

export const metadata: Metadata = {
  title: "L'Organigramme - Ministère Provincial ITP Haut-Katanga",
  description: "Visualisez l'organisation hiérarchique et structurelle du Ministère Provincial des Infrastructures et Travaux Publics.",
};

export default function Page() {
  return <OrganigrammeContent />;
}
