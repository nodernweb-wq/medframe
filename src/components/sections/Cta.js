import Icon from "@/components/ui/Icon";
import { waLink, mailLink } from "@/lib/content";

function Cta({ c }) {
  const t = c.cta, wa = waLink(c);
  return (
    <section id="contact" className="cv relative overflow-hidden bg-navy py-16 text-white lg:py-24">
      <div className="pointer-events-none absolute -top-24 start-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-aqua/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[760px] px-5 text-center lg:px-10">
        <h2 data-rv="up" className="font-head text-[30px] font-semibold leading-tight lg:text-[44px]">{t.title}</h2>
        <p data-rv="up" data-d="1" className="mt-3 text-[15px] text-[#9DB7FF] lg:text-[16px]">{t.sub}</p>
        <div data-rv="scale" data-d="2" className="mx-auto mt-9 rounded-2xl border border-white/15 bg-white/[.04] p-6 lg:p-9">
          <h3 className="font-body text-[17px] font-semibold">{t.cardTitle}</h3>
          <p className="mx-auto mt-3 max-w-[30rem] text-[14px] leading-relaxed text-white/75">{t.cardText}</p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-aqua"><Icon n="chat" className="h-[18px] w-[18px]" />{t.wa}</a>
            <a href={mailLink(c)} className="btn btn-ghost"><Icon n="mail" className="h-[18px] w-[18px]" />{t.mail}</a>
          </div>
          <a href={`mailto:${c.shared.email}`} dir="ltr" className="ulink mt-5 inline-block text-[13px] text-white/70 hover:text-white">{c.shared.email}</a>
        </div>
      </div>
    </section>
  );
}

export default Cta;
