import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Gallery from "@/components/home/Gallery";
import HomeHeader from "@/components/home/HomeHeader";
import Odometer from "@/components/home/Odometer";
import SmoothScroll from "@/components/home/SmoothScroll";
import TrackedLink from "@/components/TrackedLink";
import { education, method, mostradorShots, proof, roles, vitrinaShots, web3d } from "@/data/home";
import { site } from "@/data/site";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="home">
      <a className="skip" href="#casos">Saltar a los casos</a>
      <div className="progress" aria-hidden="true" />
      <HomeHeader />
      <SmoothScroll />

      <main id="inicio">
        <section className="wrap hero" aria-labelledby="h1">
          <div>
            <p className="hello">
              <Image src="/images/retrato.webp" alt="" width={88} height={88} priority />
              <span><span translate="no">{site.name}</span>, ingeniero en sistemas en Venezuela</span>
            </p>
            <h1 id="h1" className="disp" aria-label="Software para negocios que cobran en dólares y bolívares.">
              <span className="ln" aria-hidden="true"><span>Software para</span></span>
              <span className="ln" aria-hidden="true"><span>negocios que</span></span>
              <span className="ln" aria-hidden="true"><span>cobran en <span className="mark">dólares</span></span></span>
              <span className="ln" aria-hidden="true"><span>y <span className="mark">bolívares</span>.</span></span>
            </h1>
            <p className="sub">
              Cajas, inventario, catálogos y automatización hechos a la medida de cómo trabaja tu equipo. También escenas 3D para la web.
            </p>
            <div className="ctas">
              <a className="btn btn-acc" href="#casos">Ver los casos</a>
              <TrackedLink className="btn btn-line" href={site.whatsapp} event="portfolio_contact" targetName="project">
                Escribir por WhatsApp
              </TrackedLink>
            </div>
            <ul className="facts">
              <li><b>UTC−4</b>, hora del Este en verano</li>
              <li><b>Remoto</b> desde Venezuela</li>
            </ul>
          </div>
          <figure className="stage">
            <div className="desk-wrap">
              <Image
                className="desk"
                src="/images/work/mostrador/panel.webp"
                alt="Panel del dueño en Mostrador con ventas, merma y fiado por cobrar"
                width={1600}
                height={1000}
                sizes="(max-width: 1020px) 100vw, 640px"
                priority
              />
            </div>
            <div className="phone-par">
              <Image
                className="phone"
                src="/images/work/vitrina/catalogo-movil.webp"
                alt="Catálogo de Vitrina en el teléfono"
                width={600}
                height={1298}
                sizes="180px"
                priority
              />
            </div>
            <figcaption><span translate="no">Mostrador</span> y <span translate="no">Vitrina</span>, capturas reales</figcaption>
          </figure>
        </section>

        <div className="wrap">
          <nav className="proof tab" aria-label="Resultados verificables">
            {proof.map((p) => (
              <a key={p.source} href={p.href} className="reveal">
                <Odometer value={p.value} />
                <span className="l">{p.label}</span>
                <small>{p.source}</small>
              </a>
            ))}
          </nav>
        </div>

        <section className="wrap sec" id="casos" aria-labelledby="h-casos">
          <p className="kicker reveal">Casos</p>
          <h2 id="h-casos" className="sec-title disp reveal">Tres sistemas, tres negocios distintos</h2>

          <article className="case" id="c-mostrador">
            <div className="case-head reveal">
              <span className="n tab">01</span>
              <h3 className="disp" translate="no">Mostrador</h3>
              <span className="tag">Carnicería con frutería · cliente real · 2026</span>
            </div>
            <div className="split">
              <div className="gallery curtain">
                <Gallery shots={mostradorShots} label="Pantallas de Mostrador" />
              </div>
              <div className="story reveal">
                <dl>
                  <dt>Antes</dt>
                  <dd>Calculadora y cuaderno: precios en dólares pasados a bolívares a mano, fiado en papel y ninguna forma de saber cuánta carne se perdía al moler.</dd>
                  <dt>Lo que hice</dt>
                  <dd>Caja de teclado (código, Enter, gramos), cobro mixto, inventario en gramos con merma, tasa BCV automática y panel del dueño. Corre en una PC de la tienda, sin servidor externo.</dd>
                </dl>
                <ul className="res tab">
                  <li><b className="disp">37</b><span>pruebas automatizadas</span></li>
                  <li><b className="disp">14</b><span>fallas halladas en la prueba de ciclo de vida</span></li>
                </ul>
                <div className="case-links"><span className="muted">Svelte · PocketBase · SQLite</span></div>
              </div>
            </div>
          </article>

          <article className="case" id="c-vitrina">
            <div className="case-head reveal">
              <span className="n tab">02</span>
              <h3 className="disp" translate="no">Vitrina</h3>
              <span className="tag">Catálogos con pedidos por WhatsApp · producto propio · 2026</span>
            </div>
            <div className="gallery curtain" style={{ marginTop: 28 }}>
              <Gallery shots={vitrinaShots} label="Pantallas de Vitrina" />
            </div>
            <div className="three-col">
              <div className="reveal">
                <h4>Antes</h4>
                <p>Pedidos sueltos por WhatsApp, precios que cambian con la tasa y productos que ya no hay.</p>
              </div>
              <div className="reveal">
                <h4>Lo que hice</h4>
                <p>Catálogo por empresa, pedidos que apartan y descuentan stock en una transacción, doble factor y aislamiento desde PostgreSQL.</p>
              </div>
              <div className="reveal">
                <h4>Resultado</h4>
                <p>
                  <b className="tab">44</b> políticas RLS, <b className="tab">26</b> pantallas sin violaciones de accesibilidad y <b className="tab">37</b> pruebas.
                </p>
                <div className="case-links">
                  <a className="u" href="https://moeflowers.github.io/catalogo-saas/">Probar el boceto</a>
                  <a className="u" href="https://github.com/MoeFlowers/catalogo-saas">Código</a>
                </div>
              </div>
            </div>
          </article>

          <article className="case" id="c-ordo">
            <div className="case-head reveal">
              <span className="n tab">03</span>
              <h3 className="disp" translate="no">Ordo</h3>
              <span className="tag">Finanzas personales · en uso · 2026</span>
            </div>
            <div className="split rev">
              <div className="duo curtain">
                <Image src="/images/work/ordo/web.webp" alt="Ordo en el navegador" width={1440} height={900} sizes="(max-width: 1020px) 75vw, 360px" />
                <Image className="m" src="/images/work/ordo/movil.webp" alt="Ordo en el teléfono" width={600} height={1298} sizes="(max-width: 1020px) 25vw, 120px" />
              </div>
              <div className="story reveal">
                <dl>
                  <dt>Antes</dt>
                  <dd>Deudas en cuatro monedas con tasas que cambian a diario, en una hoja de cálculo que no dice cuánto se debe de verdad.</dd>
                  <dt>Lo que hice</dt>
                  <dd>Deudas, suscripciones, metas y gastos con tasas en vivo. Web instalable en Vue y app en Flutter sobre el mismo Supabase.</dd>
                </dl>
                <ul className="res tab">
                  <li><b className="disp">4</b><span>monedas con conversión</span></li>
                  <li><b className="disp">1</b><span>backend para web y móvil</span></li>
                </ul>
                <div className="case-links">
                  <a className="u" href="https://control-deudas-nine.vercel.app">Abrir la app</a>
                  <a className="u" href="https://github.com/MoeFlowers/ordo">Código</a>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="band" id="web3d" aria-labelledby="h-3d">
          <div className="wrap">
            <p className="kicker reveal">Web 3D</p>
            <h2 id="h-3d" className="sec-title disp reveal">Cuando el producto se entiende mejor si se ve</h2>
            <div className="band-grid">
              {web3d.map((w, i) => (
                <a key={w.title} className="band-card reveal" href={w.href}>
                  <div className="img">
                    <Image src={w.img} alt={w.alt} width={1440} height={900} sizes={i === 0 ? "(max-width: 1020px) 82vw, 520px" : "(max-width: 1020px) 82vw, 380px"} />
                  </div>
                  <h3 className="disp">{w.title}</h3>
                  <p>{w.text}</p>
                  <span className="go">Ver código</span>
                </a>
              ))}
            </div>
            <p className="band-note">
              Son conceptos propios con marcas y datos ficticios. <Link href="/3d">Recorrer el estudio 3D del portafolio</Link>
            </p>
          </div>
        </section>

        <section className="wrap sec" id="trabajo" aria-labelledby="h-trabajo">
          <div className="sec-intro">
            <div className="reveal">
              <p className="kicker">Método</p>
              <h2 id="h-trabajo" className="sec-title disp">Cómo trabajo</h2>
            </div>
            <p className="lead reveal">
              Un proceso por etapas, con entregables claros en cada una. Ves avances reales desde la primera versión, tu equipo prueba el prototipo en su operación y la entrega completa llega cuando la prueba está aprobada.
            </p>
          </div>
          <ol className="method">
            {method.map((m, i) => (
              <li key={m.title} className="reveal">
                <span className="step tab">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <p className="deliv"><span>Entregable</span>{m.deliverable}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap sec" id="experiencia" aria-labelledby="h-exp">
          <div className="sec-intro">
            <div className="reveal">
              <p className="kicker">Trayectoria</p>
              <h2 id="h-exp" className="sec-title disp">Experiencia</h2>
            </div>
            <div className="cv-actions reveal">
              <TrackedLink className="btn btn-line" href="/cv-moises-flores-es.pdf" prefetch={false} download event="portfolio_cv" targetName="cv-es">
                Descargar CV (español)
              </TrackedLink>
              <TrackedLink className="btn btn-line" href="/cv-moises-flores-en.pdf" prefetch={false} download lang="en" event="portfolio_cv" targetName="cv-en">
                Download résumé (English)
              </TrackedLink>
            </div>
          </div>
          <ol className="roles">
            {roles.map((r) => (
              <li key={r.title} className="reveal">
                <p className="when tab">{r.when}</p>
                <div>
                  <h3>{r.title}</h3>
                  <p className="org">{r.org}</p>
                </div>
                <ul>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="reveal edu">
              <p className="when tab">{education.when}</p>
              <div>
                <h3>{education.title}</h3>
                <p className="org">{education.org}</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="wrap contact" id="contacto" aria-labelledby="h-contact">
          <h2 id="h-contact" className="disp reveal">Cuéntame qué proceso te quita más tiempo.</h2>
          <div className="reveal">
            <div className="ctas">
              <TrackedLink className="btn btn-acc" href={site.whatsapp} event="portfolio_contact" targetName="project">
                Escribir por WhatsApp
              </TrackedLink>
              <TrackedLink className="btn btn-line" href={`mailto:${site.email}`} event="portfolio_contact" targetName="general">
                Enviar un correo
              </TrackedLink>
            </div>
            <p className="alt">{site.whatsappLabel} · {site.email}</p>
          </div>
        </section>
      </main>

      <footer className="wrap home-footer">
        <span>© 2026 {site.name} · Yaracuy, Venezuela</span>
        <nav aria-label="Más enlaces">
          <a className="u" href={site.github}>GitHub</a>
          <a className="u" href={site.linkedin}>LinkedIn</a>
          <Link className="u" href="/perfil">Perfil profesional</Link>
          <Link className="u" href="/3d">Estudio 3D</Link>
          <Link className="u" href="/career" hrefLang="en">English</Link>
        </nav>
      </footer>
    </div>
  );
}
