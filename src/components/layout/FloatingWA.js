"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
// WhatsApp button: hidden while the hero is on screen, shown after it.
export default function FloatingWA({ href, label }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top"); if (!hero || !("IntersectionObserver" in window)) { setShow(true); return; }
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 }); io.observe(hero); return () => io.disconnect();
  }, []);
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} tabIndex={show ? 0 : -1} className={`wa grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)] ${show ? "show" : ""}`}><Icon n="wa" className="h-7 w-7" /></a>;
}
