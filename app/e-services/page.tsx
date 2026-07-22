import EServicesContent from "./EServicesContent";
import { getEServices } from "@/sanity/lib/queries";

export const metadata = {
  title: "Portail des E-Services | Ministère des ITP",
  description: "Portail des services en ligne du Ministère pour vos démarches administratives, demandes d'agrément et permis de construire.",
};

export default async function EServicesPage() {
  const services = await getEServices();
  return <EServicesContent services={services} />;
}
