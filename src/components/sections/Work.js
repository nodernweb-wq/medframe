"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";

function Ph() {
  return (
    <div className="ph absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#2a5fa8_0%,transparent_55%),linear-gradient(160deg,#16356f,#0B1A4B)]">
      <Icon n="film" className="absolute bottom-3 start-3 h-5 w-5 text-white/30" />
    </div>
  );
}

export default function Work({ c }) {
  const w = c.work; const ref = useRef(null); const [cur, setCur] = useState(null);
  const open = (it) => { if (!it.video) return; setCur(it); requestAnimationFrame(() => ref.current?.showModal()); };
  const close = () => { ref.current?.close(); setCur(null); };
  return (
    <section id="work" className="cv bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
        <h2 data-rv="up" className="mb-8 font-head text-[28px] font-semibold leading-tight text-ink lg:mb-12 lg:text-[40px]">{w.title}</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-x-5">
          {w.items.map((it, i) => {
            const inner = (
              <>
                <span className="card-thumb lift relative block aspect-[9/16] overflow-hidden rounded-xl bg-navy">
                  {it.poster ? <Image src={it.poster} alt={it.t} fill sizes="(min-width:1024px) 280px, 45vw" quality={70} className="object-cover" /> : <Ph />}
                  <span className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" aria-hidden="true" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="play grid h-12 w-12 place-items-center rounded-full bg-white/90 text-navy shadow-lg transition-transform duration-300 group-hover:scale-110"><Icon n="play" className="ms-0.5 h-5 w-5" /></span>
                  </span>
                </span>
                <span className="mt-2.5 block text-[12px] font-medium text-ink lg:text-[13px]">{it.t}</span>
              </>
            );
            return (
              <li key={`${i}-${it.video || it.t}`} data-rv="up" data-d={i} className="group">
                {it.video ? <button type="button" onClick={() => open(it)} aria-label={`${w.play}: ${it.t}`} className="block w-full text-start">{inner}</button> : <div>{inner}</div>}
              </li>
            );
          })}
        </ul>

        <div data-rv="up" className="mt-10 text-center"><a href="#contact" className="btn btn-navy">{w.cta}</a></div>
      </div>

      <dialog ref={ref} className="vid" onClose={() => setCur(null)} onClick={(e) => e.target === ref.current && close()} aria-label={cur?.t}>
        {cur && (
          <div className="relative grid h-[100dvh] w-screen place-items-center p-4" onClick={(e) => e.target === e.currentTarget && close()}>
            <button type="button" onClick={close} aria-label={w.close} className="absolute end-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30"><Icon n="close" /></button>
            <video src={cur.video} poster={cur.poster || undefined} controls controlsList="nodownload noremoteplayback" disablePictureInPicture disableRemotePlayback autoPlay playsInline preload="metadata" onContextMenu={(e) => e.preventDefault()} draggable={false} className="max-h-[88dvh] max-w-full rounded-xl bg-black" />
          </div>
        )}
      </dialog>
    </section>
  );
}