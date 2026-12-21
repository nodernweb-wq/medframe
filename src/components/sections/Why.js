import { H2, WRAP } from "@/components/ui/styles";

function Why({ c }) {
  const w = c.why;
  return (
    <section id="why" className="cv bg-mist-2 py-14 lg:py-24">
      <div className={WRAP}>
        <h2 data-rv="up" className={`${H2} mb-8 lg:mb-12`}>{w.title}</h2>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-3 lg:gap-10">
          {w.items.map((x, i) => (
            <div key={x.t} data-rv="up" data-d={i} className="relative pt-5">
              <span className="rv-line absolute inset-x-0 top-0 h-[2px] bg-aqua" aria-hidden="true" />
              <h3 className="font-body text-[16px] font-semibold text-ink lg:text-[17px]">{x.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-mute lg:text-[15px]">{x.d}</p>
              {i === 0 && (
                <div className="mt-5 rounded-xl border border-aqua/30 bg-mist/70 p-4">
                  <p className="text-[12px] font-semibold text-ink">{w.catch.t}</p>
                  <ul className="mt-2 flex flex-col gap-1.5 text-[12px] leading-snug text-mute">
                    {w.catch.items.map((t) => <li key={t} className="flex gap-2"><span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" aria-hidden="true" />{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Why;
