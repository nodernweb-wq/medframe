"use client";
import { useEffect } from "react";
// Scroll reveals for [data-rv]. Elements already on screen at load are left alone (no flicker, no LCP cost); no-JS / crawlers see everything.
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const vh = innerHeight;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    document.querySelectorAll("[data-rv]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      if (el.dataset.d) el.style.setProperty("--d", `${Number(el.dataset.d) * 0.09}s`);
      el.classList.add("rv-init"); io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
