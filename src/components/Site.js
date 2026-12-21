import { getContent, waLink } from "@/lib/content";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/layout/FloatingWA";
import Hero from "@/components/sections/Hero";
import Trusted from "@/components/sections/Trusted";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Why from "@/components/sections/Why";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/ui/JsonLd";

export default function Site({ lang }) {
  const c = getContent(lang);
  return (
    <>
      <JsonLd c={c} />
      <Nav c={c} />
      <main>
        <Hero c={c} />
        <Trusted c={c} />
        <About c={c} />
        <Services c={c} />
        <Work c={c} />
        <Why c={c} />
        <Process c={c} />
        <Faq c={c} />
        <Cta c={c} />
      </main>
      <Footer c={c} />
      {c.shared.whatsapp && <FloatingWA href={waLink(c)} label={c.cta.wa} />}
      <Reveal />
    </>
  );
}
