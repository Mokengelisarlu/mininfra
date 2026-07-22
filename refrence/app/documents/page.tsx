import DocumentsContent from "./DocumentsContent";
import { getDocuments } from "@/sanity/lib/queries";

export const metadata = {
  title: "Centre Documentaire | Ministère des ITP",
  description: "Accédez à tous les documents officiels du ministère : rapports, circulaires, formulaires et communiqués.",
};

export default async function DocumentsPage() {
  const documents = await getDocuments();
  return <DocumentsContent documents={documents} />;
}
