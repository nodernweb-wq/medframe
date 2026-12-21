import { buildJsonLd } from "@/lib/seo";
export default function JsonLd({ c }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(c)).replace(/</g, "\\u003c") }} />;
}
