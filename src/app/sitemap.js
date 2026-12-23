import { SHARED } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap() {
  const alt = { languages: { en: `${SHARED.url}/`, ar: `${SHARED.url}/ar`, "x-default": `${SHARED.url}/` } };
  const now = new Date();
  return [
    { url: `${SHARED.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1, alternates: alt },
    { url: `${SHARED.url}/ar`, lastModified: now, changeFrequency: "monthly", priority: 0.9, alternates: alt },
  ];
}
