# EScoffee · web renovada (demo)

Sitio de una página para EScoffee, hecho con React + Vite + TypeScript estricto.

```bash
npm install
npm run dev      # desarrollo
npm test         # tests (Vitest + Testing Library)
npm run build    # producción en dist/
```

## Decisiones de diseño

- **Identidad:** el lenguaje gráfico sale de los empaques EScoffee. Las baldosas geométricas de la etiqueta
  (círculos, medias lunas, ondas) se dibujan en SVG (`src/components/Baldosa.tsx`) y forman el mosaico de la portada
  y la franja del pie.
- **Colores** tomados del logo y de los empaques: cereza `#8c1029`, granate `#94223a`, vino `#5e1626`, rosa `#e8566c`.
- **Tipografía:** Archivo condensada para titulares, Literata para el texto (Google Fonts).
- **Fotos:** las originales de escoffee.com, convertidas a WebP (de 5,2 MB a ~0,45 MB). Son de baja resolución
  (máx. ~520 px), por eso se muestran en piezas pequeñas del mosaico.
- **Contenido:** textos reales del sitio actual (origen del café, comercio directo, Educare, contacto) en
  `src/data/contenido.ts`.

## Fuera de alcance de esta demo

- Las pantallas de inicio de sesión/registro y la API del plano no se han hecho: una web informativa de cafetería no
  las necesita. Confirmar con el dueño antes de construirlas.
- La compra se hace en la tienda actual (`escoffee.com/shop`).
