import { H2, WRAP } from "@/components/ui/styles";

function Services({ c }) {
  const s = c.services;
  return (
    <section id="services" className="cv bg-mist py-14 lg:py-24">
      <div className={WRAP}>
        <h2 data-rv="up" className={`${H2} mb-8 lg:mb-12`}>{s.title}</h2>
        <ul className="grid grid-cols-[minmax(0,1fr)] border-t border-line md:grid-cols-2">
          {s.items.map((x, i) => (
            <li key={x.t} data-rv="up" data-d={i % 2} className={`svc border-b border-line px-0 py-6 md:px-7 md:py-8 ${i % 2 === 0 ? "md:border-e" : ""}`}>
              <h3 className="font-body text-[16px] font-semibold text-ink lg:text-[17px]">{x.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-aqua-dark lg:text-[15px]">{x.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
