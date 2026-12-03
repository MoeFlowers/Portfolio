import Link from "next/link";
import { site } from "@/data/site";
import type { Locale } from "@/data/capabilities";

export default function SiteFooter({ locale = "es" }: { locale?: Locale }) {
  const en = locale === "en";
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <span>© 2026 {site.name} · Yaracuy, Venezuela</span>
        <nav aria-label={en ? "More links" : "Más enlaces"}>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <Link href="/3d" lang="es">{en ? "3D studio" : "Estudio 3D"}</Link>
          {en ? <Link href="/perfil" hrefLang="es" lang="es">Español</Link> : <Link href="/career" hrefLang="en" lang="en">English</Link>}
        </nav>
      </div>
    </footer>
  );
}
