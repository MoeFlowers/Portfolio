import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="site-wrap">
        <section className="site-hero route-hero">
          <div>
            <p className="intro-line">Error 404</p>
            <h1>Esta página no existe</h1>
            <p className="lede">El enlace puede estar roto o la página cambió de lugar.</p>
            <div className="hero-actions">
              <Link href="/" className="site-button">Volver al inicio</Link>
              <Link href="/#casos" className="site-button secondary">Ver los casos</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
