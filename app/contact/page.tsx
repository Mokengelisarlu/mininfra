import { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";
import { getContactInfo } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Contact - Ministère Provincial ITP Haut-Katanga",
  description: "Contactez le Ministère Provincial des Infrastructures, Urbanisme et Habitat, Aménagement du Territoire et Affaires Foncières du Haut-Katanga.",
};

export default async function Page() {
  const contactInfo = await getContactInfo();
  return <ContactPageClient contactInfo={contactInfo} />;
}
