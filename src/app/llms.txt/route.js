import { CONTENT } from "@/data/site";
import { SHARED } from "@/data/site";
export const dynamic = "force-static";
export function GET() {
  const en = CONTENT.en, ar = CONTENT.ar;
  const body = `# MedFrame (ميدفريم)
> ${en.meta.description}

Founder: Dr. Rana (د. رنا), pharmacist. Languages: English, Arabic. Contact: ${SHARED.email}

## Pages
- [English](${SHARED.url}/)
- [العربية](${SHARED.url}/ar)

## Services
${en.services.items.map((s) => `- ${s.t}: ${s.d}`).join("\n")}

## الخدمات
${ar.services.items.map((s) => `- ${s.t}: ${s.d}`).join("\n")}

## FAQ
${en.faq.items.map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
