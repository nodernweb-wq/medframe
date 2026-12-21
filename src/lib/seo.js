import { SHARED, CONTENT } from "@/data/site";
import { abs } from "@/lib/content";

const URLS = { en: `${SHARED.url}/`, ar: `${SHARED.url}/ar` };

export function buildMetadata(lang) {
  const c = CONTENT[lang], other = lang === "ar" ? "en" : "ar";
  return {
    metadataBase: new URL(SHARED.url),
    title: { absolute: c.meta.title },
    description: c.meta.description,
    keywords: c.meta.keywords,
    applicationName: "MedFrame",
    authors: [{ name: c.seo.founder.name }],
    creator: "MedFrame",
    publisher: "MedFrame",
    category: "Video editing, healthcare marketing",
    alternates: { canonical: c.path, languages: { en: "/", ar: "/ar", "x-default": "/" } },
    openGraph: {
      type: "website", url: c.path, siteName: "MedFrame", title: c.meta.title, description: c.meta.description,
      locale: c.locale, alternateLocale: [CONTENT[other].locale],
      images: [{ url: SHARED.images.og, width: 1200, height: 630, alt: "MedFrame — medical video editing agency" }],
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: [SHARED.images.og] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1A4B" };

export function buildJsonLd(c) {
  const url = URLS[c.lang], org = `${SHARED.url}/#org`, person = `${SHARED.url}/#founder`;
  const same = Object.values(SHARED.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"], "@id": org, name: "MedFrame", alternateName: c.seo.brandAlt, url: SHARED.url,
        logo: abs("/icon-512.png"), image: abs(SHARED.images.og), description: c.meta.description, email: SHARED.email, slogan: c.hero.lines.join(" "),
        keywords: c.meta.keywords.join(", "), knowsAbout: c.seo.knows, knowsLanguage: ["en", "ar"], areaServed: "Worldwide", founder: { "@id": person },
        ...(same.length ? { sameAs: same } : {}),
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SHARED.email, availableLanguage: ["English", "Arabic"] },
        hasOfferCatalog: { "@type": "OfferCatalog", name: c.services.title, itemListElement: c.services.items.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.t, description: s.d, provider: { "@id": org } } })) },
      },
      { "@type": "Person", "@id": person, name: c.seo.founder.name, alternateName: c.seo.founder.alt, jobTitle: c.seo.founder.job, image: abs(SHARED.images.portrait.src), worksFor: { "@id": org }, knowsAbout: c.seo.knows, ...(same.length ? { sameAs: same } : {}) },
      { "@type": "WebSite", "@id": `${SHARED.url}/#website`, url: SHARED.url, name: "MedFrame", alternateName: c.seo.brandAlt, inLanguage: ["en", "ar"], publisher: { "@id": org } },
      { "@type": "WebPage", "@id": `${url}#page`, url, name: c.meta.title, description: c.meta.description, inLanguage: c.lang, isPartOf: { "@id": `${SHARED.url}/#website` }, about: { "@id": org }, primaryImageOfPage: abs(SHARED.images.og) },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: c.lang, mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}
