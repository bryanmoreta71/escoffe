# EScoffee · web renovada (demo)

Sitio de una página para EScoffee, hecho con React + Vite + TypeScript estricto.

```bash
npm install
npm run dev      # desarrollo
npm test         # tests (Vitest + Testing Library)
npm run build    # producción en dist/
```

## Decisiones de diseño (versión 2)

- **Colores de EScoffee**, sacados del logo y los empaques: vino `#5a1424`, cereza `#8c1029`, granate `#7a1d33`,
  rosa `#ec6a7d` y el plateado de la bolsa `#f3eef0`.
- **Tipografía:** Darker Grotesque para titulares grandes y Newsreader para el texto (Google Fonts).
- **Movimiento al hacer scroll** (`src/components/movimiento.ts`): las fotos flotan a distintas velocidades
  (parallax), se destapan al entrar en pantalla, la franja de regiones se desliza y en "El proceso" la foto fija cambia
  con cada paso. Se desactiva todo con `prefers-reduced-motion`.
- **Cafés** en carrusel horizontal con filtro por línea.
- **Fotos:** las originales de escoffee.com en WebP. Son de baja resolución (máx. ~520 px).
- **Contenido:** textos reales del sitio actual en `src/data/contenido.ts`.
- `demo/escoffee-demo.html`: la web entera en un solo archivo para enseñarla sin servidor.

## Fuera de alcance de esta demo

- Las pantallas de inicio de sesión/registro y la API del plano no se han hecho: una web informativa de cafetería no
  las necesita. Confirmar con el dueño antes de construirlas.
- La compra se hace en la tienda actual (`escoffee.com/shop`).
