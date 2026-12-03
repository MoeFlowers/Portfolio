// Contenido de la portada. Las cifras salen de los proyectos reales y la experiencia es la del CV
// (cv-source/build.js): si cambia uno, cambiar el otro.

export type Shot = { src: string; alt: string; label: string };

export const proof = [
  { value: "44", label: "políticas de seguridad por fila aíslan a cada empresa", source: "Vitrina", href: "#c-vitrina" },
  { value: "37", label: "pruebas automatizadas en la caja de una carnicería", source: "Mostrador", href: "#c-mostrador" },
  { value: "2.000+", label: "personas usaron la plataforma comunitaria", source: "Servicio comunitario", href: "https://comunity.vercel.app/" },
  { value: "6 h", label: "por semana menos de papeleo en una clínica", source: "Clínica odontológica", href: "https://dental-clinic-web-system.vercel.app/" },
] as const;

export const mostradorShots: Shot[] = [
  { src: "/images/work/mostrador/caja.webp", alt: "Caja con la venta en curso en dólares y bolívares", label: "Caja" },
  { src: "/images/work/mostrador/cobro.webp", alt: "Cobro mixto en dólares y bolívares", label: "Cobro" },
  { src: "/images/work/mostrador/panel.webp", alt: "Panel del dueño con ventas, merma y fiado", label: "Panel" },
  { src: "/images/work/mostrador/existencias.webp", alt: "Existencias en kilos por producto", label: "Existencias" },
  { src: "/images/work/mostrador/kardex.webp", alt: "Kardex con entradas, ventas y transformaciones", label: "Kardex" },
];

export const vitrinaShots: Shot[] = [
  { src: "/images/work/vitrina/catalogo.webp", alt: "Catálogo público de una ferretería de ejemplo", label: "Catálogo" },
  { src: "/images/work/vitrina/panel.webp", alt: "Panel de la empresa con pedidos por confirmar", label: "Panel" },
  { src: "/images/work/vitrina/inventario.webp", alt: "Inventario con existencias, reservado y disponible", label: "Inventario" },
  { src: "/images/work/vitrina/productos.webp", alt: "Lista de productos con categoría, precio y estado", label: "Productos" },
  { src: "/images/work/vitrina/admin.webp", alt: "Administración de la plataforma", label: "Administración" },
];

export const web3d = [
  {
    title: "Puerto Vivo",
    text: "Terminal de contenedores en tiempo real, de 130 a 170 FPS con gráfica dedicada.",
    href: "https://github.com/MoeFlowers/puerto-vivo",
    img: "/images/work/puerto-vivo/terminal.webp",
    alt: "Terminal de contenedores en 3D",
  },
  {
    title: "Landings 3D",
    text: "Render en Blender que avanza con el scroll, sin tirones.",
    href: "https://github.com/MoeFlowers/landings-3d",
    img: "/images/work/landings-3d/hotel.webp",
    alt: "Landing de hotel con el edificio de noche",
  },
  {
    title: "Mordisco",
    text: "Arma tu hamburguesa en 3D y pídela por WhatsApp. 75 KB antes del 3D.",
    href: "https://github.com/MoeFlowers/mordisco",
    img: "/images/work/mordisco/armador.webp",
    alt: "Armador de hamburguesa en 3D",
  },
] as const;

export const method = [
  {
    title: "Diagnóstico",
    text: "Reviso el proceso actual con las personas que lo operan: cómo venden, cobran, registran inventario y dónde se pierde tiempo o dinero.",
    deliverable: "Alcance por escrito, con prioridades y lo que queda fuera.",
  },
  {
    title: "Primera versión",
    text: "Construyo primero lo que más cuesta hoy. Tu equipo la revisa con datos reales y sus observaciones definen la siguiente iteración.",
    deliverable: "Versión funcional en un entorno de prueba.",
  },
  {
    title: "Calidad",
    text: "Pruebas automatizadas, integración continua, control de versiones y revisión de accesibilidad en cada cambio.",
    deliverable: "Código versionado con pruebas que se ejecutan en cada entrega.",
  },
  {
    title: "Prueba del prototipo",
    text: "Entrego el prototipo para que tu equipo lo use en su operación diaria durante un periodo de prueba, y ajusto lo que haga falta.",
    deliverable: "Prototipo instalado y lista de ajustes acordados.",
  },
  {
    title: "Entrega completa",
    text: "Con la prueba aprobada, despliego la versión final, documento el sistema y capacito a quienes lo usarán todos los días.",
    deliverable: "Sistema en producción, documentación y capacitación.",
  },
] as const;

export const roles = [
  {
    when: "Ene 2026 a la fecha",
    title: "Desarrollador de software",
    org: "Sector salud, empresa internacional · 100 % remoto",
    bullets: [
      "Diseño y mantengo aplicaciones web y móviles, incluidas apps en Flutter.",
      "Trabajo en un equipo internacional distribuido con Git, revisión de código e integración continua para despliegues frecuentes y estables.",
    ],
  },
  {
    when: "2024 a la fecha",
    title: "Desarrollador full-stack",
    org: "Independiente · remoto",
    bullets: [
      "Desarrollo sistemas de gestión, inventario y facturación, y apps de finanzas con Supabase y Flutter, adaptados al proceso real de cada negocio.",
      "Implemento pruebas automatizadas, integración continua y documentación técnica para entregas confiables y fáciles de mantener.",
    ],
  },
  {
    when: "Ago 2025 a ene 2026",
    title: "Pasante de TI",
    org: "Corpoelec, área ATIT · Yaracuy",
    bullets: [
      "Soporte de hardware y software: instalación y mantenimiento preventivo y correctivo de equipos.",
      "Administración de redes y servidores, incluida la configuración de proxy y conectividad.",
    ],
  },
  {
    when: "Ene a jun 2024",
    title: "Líder técnico",
    org: "Proyecto de servicio comunitario · UNEFA",
    bullets: [
      "Lideré el desarrollo de una aplicación comunitaria, del modelado de datos al despliegue y la capacitación de administradores.",
      "Configuré CI/CD con GitHub Actions y despliegues semanales sin interrupciones del servicio.",
    ],
  },
] as const;

export const education = { when: "Ago 2026", title: "Ingeniero en Sistemas", org: "UNEFA · Yaracuy, Venezuela" } as const;
