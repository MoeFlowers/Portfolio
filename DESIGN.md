# Dirección de diseño

Paleta **Billete**: papel, tinta verde casi negra y un solo acento verde dinero. Encaja con el nicho (software para negocios que cobran en dólares y bolívares) sin caer en el azul de plantilla. ENERGY 2 / RHYTHM 3 / MOTION 2.

| Token (`globals.css`) | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--background` | #f1f0e8 | #0c1310 | papel |
| `--surface` | #e5e5da | #141d19 | fondos de capturas |
| `--foreground` | #10201a | #e5ece5 | texto y reglas fuertes |
| `--muted` / `--muted-2` | #3d4a43 / #56625b | #bcc8c0 / #97a59c | texto secundario |
| `--line` / `--control` | #d3d5c8 / #87908a | #22302a / #5a6a61 | líneas y bordes de controles |
| `--action` | #1d6a46 | #5cc08a | acciones, foco, estado activo |

El verde marca acción y estado; no se usa para subidas o bajadas de cifras. Todas las parejas de texto pasan AA. La portada (`home.css`) lee estos mismos tokens y solo añade la banda 3D invertida.

Tipografía: Bricolage Grotesque (con eje óptico) para títulos y Mona Sans para el texto. Motivo: subrayado de marcador que se dibuja bajo palabras clave y bajo el enlace activo.

Composición: la portada abre con casos reales (capturas de Mostrador, Vitrina y Ordo), cifras verificables, la banda de web 3D, el método en cinco etapas (diagnóstico, primera versión, calidad, prueba del prototipo y entrega completa), experiencia según el CV y contacto por WhatsApp. Perfil, servicios y fichas de proyecto usan la misma barra, tokens y tipografía. Las fichas solo muestran capturas reales; si no hay, no muestran imagen. La ruta `/3d` es un estudio aparte con su propio estilo.

Movimiento: scroll suave solo con ratón o trackpad; animaciones ligadas al scroll dentro de `@supports` y `prefers-reduced-motion: no-preference`, así el contenido siempre se ve sin ellas. Foco visible en todos los controles; la página actual se marca con `aria-current`. El formulario valida junto a cada campo y ofrece correo alternativo si falla el envío.
