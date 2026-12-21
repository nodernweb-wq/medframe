import Image from "next/image";
import Icon from "@/components/ui/Icon";

export default function Nav({ c }) {
  const { nav, switch: sw, shared } = c; const logo = shared.images.logo;
  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-[0_1px_0_rgba(211,225,227,.8)] backdrop-blur-md">
      <div className="mx-auto flex h-[var(--nav)] max-w-[1200px] items-center justify-between gap-4 px-5 lg:px-10">
        <a href="#top" aria-label={nav.home} className="shrink-0">
          <Image src={logo.src} alt="MedFrame" width={logo.w} height={logo.h} priority sizes="48px" quality={75} className="h-9 w-auto lg:h-11" />
        </a>
        <nav aria-label={nav.menuLabel} className="hidden items-center gap-9 lg:flex">
          {nav.items.map((i) => <a key={i.id} href={`#${i.id}`} className="ulink text-[14px] font-medium text-ink/90 hover:text-aqua-dark">{i.label}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a href={sw.href} hrefLang={sw.href === "/" ? "en" : "ar"} lang={sw.href === "/" ? "en" : "ar"} aria-label={sw.aria} className="grid h-9 min-w-9 place-items-center rounded-full border border-line px-3 text-[13px] font-semibold text-ink transition-colors hover:border-aqua hover:text-aqua-dark">{sw.label}</a>
          <a href="#contact" className="btn btn-navy !h-9 !px-4 text-[13px] lg:!h-10 lg:!px-5">{nav.cta}</a>
        </div>
      </div>
    </header>
  );
}
