import Image from "next/image";

// logo image if provided, otherwise the client's name as text (no box / padding around either)
function Item({ b }) {
  return (
    <div className="mx-6 flex h-10 shrink-0 items-center lg:mx-9 lg:h-12">
      {b.logo ? (
        <Image src={b.logo} alt={b.name} width={160} height={48} sizes="160px" quality={75} className="h-9 w-auto max-w-[170px] object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 lg:h-11" />
      ) : (
        <span className="whitespace-nowrap font-head text-[19px] font-semibold text-ink/70 transition-colors duration-300 hover:text-ink lg:text-[22px]">{b.name}</span>
      )}
    </div>
  );
}

function Trusted({ c }) {
  const t = c.trusted;
  if (!t.items?.length) return null; const set = (hide) => <div className="flex shrink-0" aria-hidden={hide || undefined}>{t.items.map((b, i) => <Item key={i} b={b} />)}</div>;
  return (
    <section id="trusted" aria-label={t.text} className="cv overflow-hidden border-b border-line bg-white py-8 lg:py-10">
      <p data-rv="up" className="mb-5 px-5 text-center text-[12px] font-medium text-mute lg:text-[13px]">{t.text}</p>
      <div className="marquee-row marquee-mask overflow-hidden" dir="ltr"><div className="marquee-track">{set(false)}{set(true)}{set(true)}{set(true)}</div></div>
    </section>
  );
}

export default Trusted;
