import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-dynamic";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return (
    <NextStudio 
      config={config} 
      // The error is caused by the config object containing functions (like tools/plugins)
      // being passed across the Server/Client boundary. 
      // Since NextStudio handles the config internally, we just ensure the page is dynamic.
    />
  );
}
