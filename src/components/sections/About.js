import Image from "next/image";
import { H2, WRAP } from "@/components/ui/styles";

function About({ c }) {
  const a = c.about, { portrait } = c.shared.images; const stats = a.stats.filter((s) => s.value);
  return (
    <section id="about" className="cv bg-mist-2 py-14 lg:py-24">
      <div className={WRAP}>
        <div className="mb-8 flex flex-col items-center gap-5 text-center lg:hidden">
          <div data-rv="scale" className="relative h-44 w-44">
            <span className="spin-slow absolute -inset-2 rounded-full border-2 border-dashed border-aqua/70" aria-hidden="true" />
            <Image src={portrait.src} alt={a.imgAlt} width={352} height={352} sizes="176px" quality={70} className="h-full w-full rounded-full object-cover object-top" />
          </div>
          <h2 data-rv="up" className={H2}>{a.mobileTitle}</h2>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 data-rv="left" className={`${H2} hidden lg:block`}>{a.title}</h2>
          <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-mute lg:text-[16px]">
            {a.paras.map((p, i) => <p key={i} data-rv="up" data-d={i}>{p}</p>)}
            <ul className="mt-2 flex flex-wrap gap-2 lg:hidden" aria-label={a.title}>
              {a.chips.map((t, i) => <li key={t} data-rv="scale" data-d={i % 4} className="rounded-full border border-aqua/30 bg-white px-3.5 py-2 text-[12px] font-medium text-ink">{t}</li>)}
            </ul>
          </div>
        </div>
        {stats.length > 0 && (
          <dl className="mt-10 grid grid-cols-3 border-t border-line pt-8 text-center lg:mt-14">
            {stats.map((s, i) => (
              <div key={s.label} data-rv="up" data-d={i} className="px-2 [&:not(:first-child)]:border-s [&:not(:first-child)]:border-line">
                <dd className="font-head text-[26px] font-semibold text-ink lg:text-[36px]">{s.value}</dd>
                <dt className="mt-1 text-[11px] text-mute lg:text-[13px]">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export default About;
