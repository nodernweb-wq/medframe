import { CONTENT, SHARED } from "@/data/site";

// the ONLY place the site reads its data from (swap this for Firestore/CMS later)
export function getContent(lang) { return { ...CONTENT[lang === "ar" ? "ar" : "en"], shared: SHARED }; }
export const LANGS = ["en", "ar"];
export const abs = (p) => (p.startsWith("http") ? p : `${SHARED.url}${p}`);
export const waLink = (c) => `https://wa.me/${SHARED.whatsapp}?text=${encodeURIComponent(c.cta.waText)}`;
export const mailLink = (c) => `mailto:${SHARED.email}?subject=${encodeURIComponent(c.cta.mailSubject)}`;
