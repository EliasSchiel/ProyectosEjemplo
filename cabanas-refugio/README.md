# Refugio del Bosque · Sitio de cabañas (demo)

Sitio de una página para un complejo de 4 cabañas, con reservas por WhatsApp.
Hecho con **Astro** y **Tailwind CSS**. Compila a HTML, CSS y JS estáticos, así que se puede alojar gratis.

> Proyecto de demostración: el complejo, las personas, los precios y los datos de contacto son ficticios.

## Cómo correrlo

```bash
npm install      # la primera vez
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera el sitio final en dist/
npm run preview  # sirve dist/ para revisarlo antes de subirlo
```

Requiere Node.js 22.23.4 o superior (lo pide Astro 7). Recomendado: la versión LTS de nodejs.org.

## Dónde se cambia cada cosa

| Quiero cambiar…                          | Archivo                              |
| ---------------------------------------- | ------------------------------------ |
| Nombre, WhatsApp, email, dirección, seña, noches mínimas | `src/data/sitio.ts`     |
| Cabañas (precio, capacidad, textos, foto) | `src/data/cabanas.ts`               |
| Colores y tipografías                     | `src/styles/global.css` (bloque `@theme`) |
| Fotos                                     | `src/assets/img/` (mismo nombre de archivo = reemplazo directo) |
| Textos de cada sección                    | `src/components/*.astro`            |
| Lógica de la reserva                      | `src/scripts/reserva.ts`            |

## Cómo está armado

```
src/
├─ pages/index.astro        → arma la página con las secciones, en orden
├─ layouts/Base.astro       → <head>, metadatos y estilos globales
├─ components/
│  ├─ Encabezado.astro      → menú fijo (transparente sobre la portada) y menú móvil
│  ├─ Portada.astro         → foto principal + búsqueda rápida (#busqueda)
│  ├─ Complejo.astro        → "Sobre nosotros" y datos del complejo
│  ├─ Cabanas.astro         → tarjetas generadas desde data/cabanas.ts
│  ├─ Experiencias.astro    → mosaico de fotos y servicios incluidos
│  ├─ Reserva.astro         → formulario y resumen (#reserva)
│  ├─ Ubicacion.astro       → contacto, mapa y distancias
│  ├─ Preguntas.astro       → preguntas frecuentes
│  ├─ Pie.astro
│  └─ Icono.astro           → íconos SVG propios (sin fuentes de íconos externas)
├─ data/                    → todo el contenido editable
├─ lib/
│  ├─ formato.ts            → formato de pesos y link de WhatsApp
│  └─ imagenes.ts           → busca una imagen de assets/img por nombre
└─ scripts/reserva.ts       → se ejecuta en el navegador
```

### Cómo se comunica la reserva

`src/scripts/reserva.ts` es el único JavaScript de la página (además del menú del encabezado) y conecta tres partes:

1. **Búsqueda rápida de la portada** (`#busqueda`): al enviarla copia fechas y huéspedes al formulario,
   elige la cabaña más chica donde entran todos y hace scroll hasta `#reservar`.
2. **Botones "Reservar X"** de las tarjetas (`[data-cabana]`): seleccionan esa cabaña en el formulario.
3. **Formulario** (`#reserva`): con cada cambio recalcula noches, total y seña, y actualiza el `href` del botón
   de WhatsApp con el mensaje armado. Al hacer clic valida (nombre, fechas, estadía mínima, capacidad);
   si hay un error, cancela la apertura y lo muestra.

Los datos vienen de los mismos archivos que usa el HTML (`data/cabanas.ts`, `data/sitio.ts`), así que un cambio
de precio o de cabaña se refleja en las tarjetas, en el selector y en el cálculo a la vez.

## Fotos

Las imágenes actuales son provisorias (generadas con IA y de baja resolución, 512 px).
Para el sitio final conviene usar fotos reales del cliente. Si no hay, sirven bancos con licencia
de uso comercial gratuito, como [Unsplash](https://unsplash.com/license) o [Pexels](https://www.pexels.com/license/).
No uses imágenes sacadas de Google Imágenes: en general tienen derechos de autor.

Para reemplazar una foto, guardá la nueva en `src/assets/img/` con el mismo nombre (por ejemplo `hero.jpg`).
Astro la convierte a WebP y genera los tamaños necesarios al compilar. Para la portada, usá al menos 1920 px de ancho.

## Publicarlo

Cualquier hosting estático sirve: Netlify, Vercel, Cloudflare Pages o GitHub Pages.
Comando de compilación: `npm run build`. Carpeta a publicar: `dist`.
