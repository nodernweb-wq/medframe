import Icon from "@/components/ui/Icon";

export default function Footer({ c }) {
  const f = c.footer, soc = c.shared.social;
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-5 py-8 text-center lg:flex-row lg:justify-between lg:px-10 lg:text-start">
        <div><p className="text-[13px] text-white/80">{f.text}</p><a href={`mailto:${c.shared.email}`} dir="ltr" className="ulink mt-1 inline-block text-[12px] text-white/60 hover:text-white">{c.shared.email}</a></div>
        <div className="flex items-center gap-2">
          {Object.keys(f.social).filter((k) => soc[k]).map((k) => (
            <a key={k} href={soc[k]} target="_blank" rel="noopener noreferrer me" aria-label={f.social[k]} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-aqua hover:text-aqua"><Icon n={k} className="h-[18px] w-[18px]" /></a>
          ))}
          <a href="#top" aria-label={f.up} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-aqua hover:text-aqua"><Icon n="up" className="h-[18px] w-[18px]" /></a>
        </div>
      </div>
    </footer>
  );
}
