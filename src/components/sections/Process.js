import { H2, WRAP } from "@/components/ui/styles";

function Process({ c }) {
  const p = c.process;
  return (
    <section id="process" className="cv bg-mist py-14 lg:py-24">
      <div className={WRAP}>
        <h2 data-rv="up" className={`${H2} mb-8 lg:mb-12`}>{p.title}</h2>
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-4 lg:gap-8">
          {p.steps.map((s, i) => (
            <li key={s.t} data-rv="up" data-d={i} className="flex gap-4 lg:flex-col lg:gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-semibold text-white">{i + 1}</span>
              <div><h3 className="font-body text-[16px] font-semibold text-ink lg:text-[17px]">{s.t}</h3><p className="mt-1.5 text-[14px] leading-relaxed text-mute">{s.d}</p></div>
            </li>
          ))}
        </ol>
        <div data-rv="up" className="mt-9 flex flex-col items-start gap-4">
          <a href="#contact" className="btn btn-navy">{p.cta}</a>
          <p className="text-[13px] text-mute">{p.note} <a href="#contact" className="ulink font-medium text-ink">{p.quote}</a></p>
        </div>
      </div>
    </section>
  );
}

export default Process;
