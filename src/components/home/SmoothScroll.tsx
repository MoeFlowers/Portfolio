"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Scroll con inercia solo con ratón o trackpad. En pantallas táctiles y con
 * prefers-reduced-motion se deja el scroll nativo. Las anclas internas usan la misma inercia
 * y compensan la barra fija.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const lenis = reduce || coarse ? null : new Lenis({ lerp: 0.1, smoothWheel: true });
    let frame = 0;
    if (lenis) {
      const raf = (t: number) => {
        lenis.raf(t);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -76, duration: 1.1 });
      else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", a.hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
