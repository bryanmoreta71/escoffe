# EScoffee · web renovada (demo)

Sitio de una página para EScoffee, hecho con React + Vite + TypeScript estricto.

```bash
npm install
npm run dev      # desarrollo
npm test         # tests (Vitest + Testing Library)
npm run build    # producción en dist/
```

## Decisiones de diseño (versión 4)

- **Todo lo que tiene la web actual, rehecho:** Cold Brew en portada (con Supermaxi y Megamaxi, como en su banner),
  categorías (Café de especialidad, Origen único, Educare, World of Coffee, Guías), nuevos lanzamientos, variedad de
  cafés, las semillas del café (comercio directo, en temporada, nos esforzamos por lo mejor), contacto, desarrollo
  sostenible, pie con las cuatro columnas de enlaces y redes, y botón flotante de WhatsApp.
- **Idiomas** (`src/i18n.tsx`, `src/data/textos.ts`, `src/data/traducciones/`): once idiomas propios, al instante y sin
  salir de la página: español e inglés en la pastilla ES/EN, y francés, alemán, italiano, portugués, neerlandés, sueco,
  ruso, chino y árabe (de derecha a izquierda) en el globo. El idioma elegido se recuerda. Sin Google Translate.
- **Menú de barritas** (`Cabecera.tsx`): Inicio, EScoffee, Educare, Tienda, Grupo ES y Contáctenos a pantalla
  completa, con sus submenús, y **buscador** (`Buscador.tsx`) que busca cafés y secciones; Enter busca en la tienda.
- **Nuevos lanzamientos** (`Lanzamientos.tsx`): los 24 productos de la tienda en cartas que avanzan solas cada 3,6 s,
  con filtro por línea. Los cafés de región van sobre su paisaje ilustrado (`Paisajes.tsx`); el resto, sobre fondo de
  estudio o en su foto. Se pausa con el botón, el puntero o el foco, y fuera de pantalla.
- **Imágenes en HD:** todas salen de la tienda del cliente (originales de 800 a 2000 px); los empaques se recortaron.
  No se usaron fotos de Pinterest ni de bancos de imágenes (derechos de autor).
- **Capuchino que se revuelve** (`Taza.tsx`, `espuma.ts`, `capuchino.ts`): capuchino con un tulipán en capas de
  barista, en taza de porcelana con su plato y una cucharita dorada. Al pasar el cursor (o el dedo) la cuchara se
  levanta del plato (su sombra se separa), sigue la mano con algo de inercia y, dentro del café, lo revuelve con una
  simulación de fluido propia (velocidades sin divergencia en una rejilla de 72×72 y color de 360×360 que viaja con
  ellas). Al soltar, la cuchara vuelve al plato; al salir de pantalla el capuchino vuelve a estar recién servido.
  Sin librerías; ~9 ms por fotograma en escritorio.
- **Animaciones** SVG/CSS propias: gotas de condensación y brillo en las latas, viaje del grano
  con el scroll, contadores, granos que flotan y brote que se mece. Todo se apaga con `prefers-reduced-motion`.
- **Colores de EScoffee:** vino `#5a1424`, cereza `#8c1029`, granate `#7a1d33`, rosa `#ec6a7d`, plata `#f3eef0`.
  Tipografía Darker Grotesque y Newsreader.
- `demo/escoffee-demo.html`: la web entera en un solo archivo para enseñarla sin servidor.

## Fuera de alcance de esta demo

- Las pantallas de inicio de sesión/registro y la API del plano no se han hecho: una web informativa de cafetería no
  las necesita. Confirmar con el dueño antes de construirlas.
- La compra se hace en la tienda actual (`escoffee.com/shop`).
- Algunos enlaces del pie apuntan a páginas de WordPress de escoffee.com (guías, contacto); si se reemplaza
  WordPress hay que rehacerlas o redirigirlas.
