"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { trackPortfolioEvent } from "@/lib/analytics";

const sections = [
  { id: "casos", label: "Casos" },
  { id: "web3d", label: "Web 3D" },
  { id: "trabajo", label: "Cómo trabajo" },
  { id: "experiencia", label: "Experiencia" },
  { id: "contacto", label: "Contacto" },
] as const;

export default function HomeHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const lastY = useRef(0);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Se esconde al bajar y vuelve al subir; nunca con el menú abierto
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 400 || y < lastY.current - 4) setAway(false);
      else if (!openRef.current && y > lastY.current + 4) setAway(true);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección activa en la navegación
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`home-header${scrolled || open ? " scrolled" : ""}${away && !open ? " away" : ""}`}>
      <div className="wrap bar">
        <a className="brand" href="#inicio" translate="no">{site.name}</a>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Principal">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-acc" href={site.whatsapp} onClick={() => trackPortfolioEvent("portfolio_contact", "project")}>
          Escribir por WhatsApp
        </a>
        <ThemeToggle />
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
