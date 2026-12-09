import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import TrackedLink from "./TrackedLink";
import { site } from "@/data/site";
import type { Locale } from "@/data/capabilities";

type HeaderProps = {
  locale?: Locale;
  current?: "professional" | "services" | "project";
};

/** Barra de las páginas internas. Misma estética que la de la portada, con enlaces a páginas en vez de anclas. */
export default function SiteHeader({ locale = "es", current }: HeaderProps) {
  const en = locale === "en";
  return (
    <>
      <a className="skip-link" href="#main-content">{en ? "Skip to content" : "Saltar al contenido"}</a>
      <header className="site-header">
        <div className="site-wrap site-nav">
          <Link href="/" className="site-signature" translate="no">{site.name}</Link>
          <nav aria-label={en ? "Main navigation" : "Navegación principal"}>
            <Link href="/#casos" lang="es">{en ? "Case studies" : "Casos"}</Link>
            <Link href="/servicios" lang="es" aria-current={current === "services" ? "page" : undefined}>Servicios</Link>
            <Link href={en ? "/career" : "/perfil"} aria-current={current === "professional" ? "page" : undefined}>{en ? "Career" : "Perfil"}</Link>
            <Link href="/#contacto" lang="es">{en ? "Contact" : "Contacto"}</Link>
          </nav>
          <TrackedLink href={site.whatsapp} event="portfolio_contact" targetName={en ? "career" : "project"} className="site-button nav-cta">
            {en ? "Message on WhatsApp" : "Escribir por WhatsApp"}
          </TrackedLink>
          <ThemeToggle locale={locale} />
        </div>
      </header>
    </>
  );
}
