"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/** Botón de tema compartido por la portada y las demás páginas. */
export default function ThemeToggle({ locale = "es" }: { locale?: "es" | "en" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evita mismatch de hidratación: el tema solo se conoce en el cliente
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <span className="theme-button icon-btn" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";
  const label = locale === "en"
    ? (isDark ? "Switch to light theme" : "Switch to dark theme")
    : (isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro");

  return (
    <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")} aria-label={label} className="theme-button icon-btn">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10 1.5v2.2M10 16.3v2.2M1.5 10h2.2M16.3 10h2.2M4 4l1.5 1.5M14.5 14.5 16 16M4 16l1.5-1.5M14.5 5.5 16 4" stroke="currentColor" strokeWidth="1.6" />
          </>
        ) : (
          <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        )}
      </svg>
    </button>
  );
}
