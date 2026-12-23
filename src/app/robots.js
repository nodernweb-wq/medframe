import { SHARED } from "@/data/site";
export const dynamic = "force-static";
export default function robots() { return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SHARED.url}/sitemap.xml`, host: SHARED.url }; }
