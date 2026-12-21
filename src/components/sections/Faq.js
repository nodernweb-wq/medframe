import Icon from "@/components/ui/Icon";
import { H2 } from "@/components/ui/styles";

function Faq({ c }) {
  const f = c.faq;
  return (
    <section id="faq" className="cv bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[760px] px-5 lg:px-10">
        <h2 data-rv="up" className={`${H2} mb-7 lg:mb-10`}>{f.title}</h2>
        <div className="border-t border-line">
          {f.items.map((x, i) => (
            <details key={x.q} data-rv="up" data-d={i} className="group border-b border-line">
              <summary className="flex items-center justify-between gap-4 py-5 text-[15px] font-medium text-ink transition-colors hover:text-aqua-dark">
                <h3 className="font-body text-[15px] font-medium">{x.q}</h3>
                <Icon n="plus" className="pl h-4 w-4 shrink-0" />
              </summary>
              <p className="ans pb-5 pe-8 text-[14px] leading-relaxed text-mute">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
