# EScoffee · web renovada (demo)

Sitio de una página para EScoffee, hecho con React + Vite + TypeScript estricto.

```bash
npm install
npm run dev      # desarrollo
npm test         # tests (Vitest + Testing Library)
npm run build    # producción en dist/
```

## Decisiones de diseño (versión 3)

- **Colores de EScoffee**, sacados del logo y los empaques: vino `#5a1424`, cereza `#8c1029`, granate `#7a1d33`,
  rosa `#ec6a7d` y el plateado de la bolsa `#f3eef0`.
- **Tipografía:** Darker Grotesque para titulares grandes y Newsreader para el texto (Google Fonts).
- **Movimiento al hacer scroll** (`src/components/movimiento.ts`): las fotos flotan a distintas velocidades
  (parallax), se destapan al entrar en pantalla y la franja de regiones se desliza.
- **Animaciones de café dibujadas en SVG** (sin librerías):
  - Portada (`Taza.tsx`): taza vista desde arriba con arte latte que gira despacio, vapor y ondas en el café al pasar
    el puntero o tocar.
  - "Del cafetal a tu taza" (`Viaje.tsx`): escena fija que avanza con el scroll: la cereza cae de la rama, se abre en dos
    semillas, se secan al sol, se tuestan (cambian de verde a marrón) y caen en una taza que se llena y echa vapor.
  - Cifras de comercio directo que cuentan al aparecer (`Contador.tsx`).
  - Vitrina de regiones (`Regiones.tsx` + `Paisajes.tsx`): los 8 cafés de región en una fila de cartas que avanza
    sola cada 3,6 s. Cada carta tiene su paisaje ilustrado y animado (la Mitad del Mundo, el volcán Imbabura con su
    llama, la selva con el tucán, la playa manabita, la guitarra de Loja, la tortuga de Galápagos, el pueblo de Zaruma
    y el cerro Mandango) con el empaque recortado apoyado en el suelo. Al pasar el puntero, las capas del paisaje
    hacen paralaje. Se pausa con el botón, con el puntero o el foco sobre las cartas y fuera de pantalla; con
    movimiento reducido no avanza sola. Los empaques recortados (`bolsa-*-sola.webp`) se generaron de los originales.
  - Todo se desactiva con `prefers-reduced-motion` (se muestra la lista de pasos sin animación).
- **Cafés** en carrusel horizontal con filtro por línea.
- **Fotos:** las originales de escoffee.com en WebP. Son de baja resolución (máx. ~520 px).
- **Contenido:** textos reales del sitio actual en `src/data/contenido.ts`.
- `demo/escoffee-demo.html`: la web entera en un solo archivo para enseñarla sin servidor.

## Fuera de alcance de esta demo

- Las pantallas de inicio de sesión/registro y la API del plano no se han hecho: una web informativa de cafetería no
  las necesita. Confirmar con el dueño antes de construirlas.
- La compra se hace en la tienda actual (`escoffee.com/shop`).
