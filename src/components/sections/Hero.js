import Image, { getImageProps } from "next/image";
import Icon from "@/components/ui/Icon";
import { waLink } from "@/lib/content";

export default function Hero({ c }) {
  const h = c.hero,
    { portrait, office, heroBg } = c.shared.images;
  const d = getImageProps({
    src: portrait.src,
    width: portrait.w,
    height: portrait.h,
    alt: h.imgAlt,
    sizes: "480px",
    quality: 75,
  }).props;
  const m = getImageProps({
    src: office.src,
    width: office.w,
    height: office.h,
    alt: h.imgAlt,
    sizes: "100vw",
    quality: 75,
    priority: true,
  }).props;
  const dl = (s) => ({ "--d": `${s}s` });
  return (
    <section
      id="top"
      className="relative isolate h-[calc(100svh-var(--nav))] overflow-hidden bg-navy text-white"
    >
      {/* desktop background: banner + animated pulse line */}
      <div
        className="absolute inset-y-0 start-0 hidden w-[62%] lg:block"
        aria-hidden="true"
      >
        <Image
          src={heroBg.src}
          alt=""
          fill
          sizes="62vw"
          quality={60}
          className="object-cover object-left opacity-60"
        />
      </div>
      <div
        className="absolute inset-0 hidden bg-gradient-to-r from-navy/70 via-navy/85 to-navy lg:block"
        aria-hidden="true"
      />
      <svg
        className="absolute inset-x-0 top-[80%] hidden h-[14%] w-full opacity-40 lg:block"
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="pulse-path"
          pathLength="1"
          d="M0 55H260L285 55 305 12 335 92 360 30 380 55H640L665 55 685 22 710 80 730 55H1000"
          stroke="#12B5CF"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="mx-auto flex h-full max-w-[1200px] flex-col justify-end px-5 pb-5 lg:grid lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-12 lg:px-10 lg:pb-0">
        {/* photo: full-bleed background on mobile, framed portrait on desktop (one <picture>, one download) */}
        <div className="absolute inset-0 lg:relative lg:order-2 lg:inset-auto lg:h-[min(56svh,500px)] lg:aspect-[5/6] lg:justify-self-end">
          <picture className="block h-full w-full overflow-hidden lg:absolute lg:inset-3 lg:h-auto lg:w-auto lg:rounded-lg">
            <source
              media="(min-width:1024px)"
              srcSet={d.srcSet}
              sizes="480px"
            />
            <img
              {...m}
              fetchPriority="high"
              className="e-zoom h-full w-full object-cover object-[50%_16%] lg:object-top"
            />
          </picture>
          <span
            className="e-bracket absolute -start-1 -top-1 hidden h-10 w-10 rounded-ss-md border-s-2 border-t-2 border-aqua lg:block"
            style={dl(0.7)}
            aria-hidden="true"
          />
          <span
            className="e-bracket absolute -bottom-1 -end-1 hidden h-10 w-10 rounded-ee-md border-b-2 border-e-2 border-aqua lg:block"
            style={dl(0.85)}
            aria-hidden="true"
          />
          <p
            className="e-up absolute inset-x-0 top-full mt-4 hidden text-center text-[12px] text-white/75 lg:block"
            style={dl(1.1)}
          >
            {h.caption}
          </p>
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 via-50% to-navy/0 lg:hidden"
          aria-hidden="true"
        />

        <span
          className="e-up absolute start-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-2 text-[12px] font-medium backdrop-blur-md lg:hidden"
          style={dl(0.2)}
        >
          <Icon n="film" className="h-3.5 w-3.5 text-aqua" />
          {h.badge}
        </span>

        <div className="relative z-10 flex flex-col gap-3 lg:order-1 lg:gap-[clamp(14px,2.6svh,26px)]">
          <p
            className="e-up hidden text-[13px] font-medium tracking-wide text-aqua lg:block"
            style={dl(0.15)}
          >
            MedFrame
          </p>
          <p
            className="e-up text-[13px] text-white/80 lg:hidden"
            style={dl(0.25)}
          >
            {h.intro}
          </p>
          <h1 className="text-[clamp(25px,7vw,28px)] font-semibold leading-[1.12] tracking-tight lg:text-[clamp(38px,min(4.6vw,8.2svh),64px)]">
            {h.lines.map((l, i) => (
              <span key={i} className="mk">
                <span style={dl(0.3 + i * 0.12)}>{l}</span>
              </span>
            ))}
          </h1>
          <p
            className="e-up hidden max-w-[34rem] text-[16px] leading-relaxed text-white/80 lg:block"
            style={dl(0.75)}
          >
            {h.sub}
          </p>
          <div
            className="e-up flex flex-col gap-2 text-[14px] leading-snug text-white/85 lg:hidden"
            style={dl(0.6)}
          >
            <p>{h.subMobile}</p>
            <p className="[@media(max-height:720px)]:hidden">{h.subMobile2}</p>
          </div>
          <div
            className="e-up mt-1 flex flex-wrap items-center gap-3"
            style={dl(0.9)}
          >
            <a href="#work" className="btn btn-aqua">
              {h.view}
            </a>
            <a href="#contact" className="btn btn-ghost hidden lg:inline-flex">
              {h.talk}
            </a>
            <a href="#contact" className="btn btn-ghost lg:hidden">
              {h.plan}
            </a>
          </div>
          <a
            href="#process"
            className="e-up ulink w-fit text-[13px] font-medium text-white/85 hover:text-white"
            style={dl(1.05)}
          >
            {h.how}
          </a>
          <div
            className="e-up mt-1 flex items-center justify-between gap-3 border-t border-white/15 pt-3 lg:hidden"
            style={dl(1.1)}
          >
            <p className="text-[12px] text-white/70">{h.note}</p>
            <a
              href="#about"
              aria-label={h.scroll}
              className="chev grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/30"
            >
              <Icon n="chevD" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
