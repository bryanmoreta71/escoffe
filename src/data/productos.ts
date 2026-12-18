// Catálogo tomado de la tienda de escoffee.com (notas de cata de cada ficha de producto).
// Las fotos son las del propio cliente, en alta resolución, en public/img.

export type Linea = 'region' | 'casa' | 'saborizado' | 'nanolot' | 'coldbrew' | 'capsulas';

/** Cómo se presenta la imagen en su carta: paisaje ilustrado, empaque recortado o foto completa. */
export type Presentacion = 'paisaje' | 'recorte' | 'foto';

export interface Producto {
  id: string;
  nombre: string;
  linea: Linea;
  imagen: string;
  presentacion: Presentacion;
  url: string;
  notas: { es: string; en: string };
}

const T = 'https://escoffee.com/shop';

export const productos: readonly Producto[] = [
  {
    id: 'ecuador',
    nombre: 'Ecuador',
    linea: 'region',
    imagen: 'bolsa-ecuador-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/100-126-ecuador-specialty-blend-tostado-y-molido-350-gramos-1230000000.html`,
    notas: {
      es: 'Cuerpo cremoso, sabor a frutos cítricos, notas a chocolate y ligeros tonos a nueces.',
      en: 'Creamy body, citrus fruit flavour, chocolate notes and a light hint of nuts.',
    },
  },
  {
    id: 'imbabura',
    nombre: 'Imbabura',
    linea: 'region',
    imagen: 'bolsa-imbabura-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/472-134-imbabura-specialty-blend-tostado-y-molido-350-grs-1230000000.html`,
    notas: {
      es: 'Cuerpo aterciopelado, sabor frutal cítrico, con ligeras notas a miel y durazno.',
      en: 'Velvety body, citrus fruit flavour, with light notes of honey and peach.',
    },
  },
  {
    id: 'amazonas',
    nombre: 'Amazonas',
    linea: 'region',
    imagen: 'bolsa-amazonas-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/477-146-amazonas-blend-en-grano-de-350gr-1230000000.html`,
    notas: {
      es: 'Cuerpo sedoso, sabor a frutos secos, nueces y notas ligeras a chocolate.',
      en: 'Silky body, dried fruit and nut flavour with light chocolate notes.',
    },
  },
  {
    id: 'manabi',
    nombre: 'Manabí',
    linea: 'region',
    imagen: 'bolsa-manabi-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/480-152-manabi-escoffee-blend-tostado-en-grano-350-g-1230000000.html`,
    notas: {
      es: 'Cuerpo achocolatado, sabor a frutos rojos, fruta deshidratada y notas vinosas.',
      en: 'Chocolatey body, red berry and dried fruit flavour with winey notes.',
    },
  },
  {
    id: 'loja',
    nombre: 'Loja',
    linea: 'region',
    imagen: 'bolsa-loja-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/473-136-loja-specialty-blend-tostado-y-molido-350-gramos-1230000000.html`,
    notas: {
      es: 'Cuerpo aterciopelado, sabor frutal cítrico, con notas a durazno y ligeros tonos a caramelo.',
      en: 'Velvety body, citrus fruit flavour, with peach notes and a light hint of caramel.',
    },
  },
  {
    id: 'galapagos',
    nombre: 'Galápagos',
    linea: 'region',
    imagen: 'bolsa-galapagos-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/471-130-galapagos-specialty-blend-tostado-y-molido-350-gramos-1230000000.html`,
    notas: {
      es: 'Cuerpo sedoso, sabor a chocolate con notas a frutos secos y ligeros tonos a naranja. Ideal para Cold Brew.',
      en: 'Silky body, chocolate flavour with dried fruit notes and a hint of orange. Ideal for cold brew.',
    },
  },
  {
    id: 'zaruma',
    nombre: 'Zaruma',
    linea: 'region',
    imagen: 'bolsa-zaruma-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/476-144-zaruma-blend-en-grano-350-g-1230000000.html`,
    notas: {
      es: 'Cuerpo cremoso, sabor a frutos rojos, con ligeras notas a vino.',
      en: 'Creamy body, red berry flavour, with light notes of wine.',
    },
  },
  {
    id: 'vilcabamba',
    nombre: 'Vilcabamba',
    linea: 'region',
    imagen: 'bolsa-vilcabamba-sola',
    presentacion: 'paisaje',
    url: `${T}/inicio/639-260-vilcabamba-specialty-blend.html`,
    notas: {
      es: 'Specialty blend del valle de Vilcabamba, en Loja.',
      en: 'Specialty blend from the Vilcabamba valley, in Loja.',
    },
  },
  {
    id: 'clasico',
    nombre: 'Clásico Blend',
    linea: 'casa',
    imagen: 'prod-clasico',
    presentacion: 'recorte',
    url: `${T}/cafe/444-158-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
    notas: {
      es: 'Notas a chocolate y ligeros tonos de nueces. Ideal para americano y filtrados.',
      en: 'Chocolate notes and a light hint of nuts. Ideal for americano and filter coffee.',
    },
  },
  {
    id: 'intenso',
    nombre: 'Intenso Blend',
    linea: 'casa',
    imagen: 'prod-intenso',
    presentacion: 'recorte',
    url: `${T}/cafe/481-154-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
    notas: {
      es: 'Tueste oscuro, cuerpo sedoso, avellanas tostadas, chocolate negro y vainilla. Ideal para espresso y moka.',
      en: 'Dark roast, silky body, toasted hazelnut, dark chocolate and vanilla. Ideal for espresso and moka.',
    },
  },
  {
    id: 'forte',
    nombre: 'Forte Blend',
    linea: 'casa',
    imagen: 'prod-forte',
    presentacion: 'recorte',
    url: `${T}/cafe/482-162-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
    notas: {
      es: 'Tueste oscuro, alta fragancia, chocolate oscuro con ligeras notas de frutos rojos.',
      en: 'Dark roast, high fragrance, dark chocolate with light red berry notes.',
    },
  },
  {
    id: 'descafeinado',
    nombre: 'Descafeinado Blend',
    linea: 'casa',
    imagen: 'prod-descafeinado',
    presentacion: 'recorte',
    url: `${T}/inicio/610-254-descafeinado-blend.html`,
    notas: {
      es: 'Cuerpo aterciopelado, dulce y con ligeras notas cítricas, a cualquier hora.',
      en: 'Velvety, sweet body with light citrus notes, any time of day.',
    },
  },
  {
    id: 'vainilla',
    nombre: 'Vainilla',
    linea: 'saborizado',
    imagen: 'prod-vainilla',
    presentacion: 'recorte',
    url: `${T}/cafe/110-saborizado-vainilla-tostado-y-molido-250-gramos-1230000000.html`,
    notas: { es: 'Café arábica molido con sabor a vainilla.', en: 'Ground arabica coffee with vanilla flavour.' },
  },
  {
    id: 'canela',
    nombre: 'Canela',
    linea: 'saborizado',
    imagen: 'prod-canela',
    presentacion: 'recorte',
    url: `${T}/cafe/111-saborizado-canela-tostado-y-molido-250-gramos-1230000000.html`,
    notas: { es: 'Café arábica molido con sabor a canela.', en: 'Ground arabica coffee with cinnamon flavour.' },
  },
  {
    id: 'nanolot-85',
    nombre: 'Nanolot 85+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-85',
    presentacion: 'foto',
    url: `${T}/inicio/635-imbabura-ibarra.html`,
    notas: {
      es: 'Serie limitada. Micro-lotes de perfil limpio, balanceado y agradable.',
      en: 'Limited series. Micro-lots with clean, balanced and pleasant profiles.',
    },
  },
  {
    id: 'nanolot-87',
    nombre: 'Nanolot 87+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-87',
    presentacion: 'foto',
    url: `${T}/inicio/634-loja-chaguarpamba.html`,
    notas: {
      es: 'Mayor complejidad aromática, acidez brillante y perfiles más expresivos.',
      en: 'More aromatic complexity, brighter acidity and more expressive profiles.',
    },
  },
  {
    id: 'nanolot-88',
    nombre: 'Nanolot 88+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-88',
    presentacion: 'foto',
    url: `${T}/inicio/636-loja-saraguro.html`,
    notas: {
      es: 'Dulzor profundo, elegancia en boca y aromas que permanecen.',
      en: 'Deep sweetness, an elegant mouthfeel and lingering aromas.',
    },
  },
  {
    id: 'cold-brew',
    nombre: 'Cold Brew',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew',
    presentacion: 'foto',
    url: `${T}/inicio/617-cold-brew.html`,
    notas: {
      es: 'Listo para tomar: café extraído en frío, suave, sin acidez ni amargor.',
      en: 'Ready to drink: cold-extracted coffee, smooth, with no acidity or bitterness.',
    },
  },
  {
    id: 'cold-brew-x3',
    nombre: 'Cold Brew x3',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew-x3',
    presentacion: 'foto',
    url: `${T}/inicio/618-cold-brew-x3.html`,
    notas: {
      es: 'Tres latas para la semana, la mixología o el pre-entreno.',
      en: 'Three cans for the week, for mixology or before a workout.',
    },
  },
  {
    id: 'cold-brew-x6',
    nombre: 'Cold Brew x6',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew-x6',
    presentacion: 'foto',
    url: `${T}/inicio/619-cold-brew-x6.html`,
    notas: { es: 'Seis latas: tu dosis de energía pura, siempre fría.', en: 'Six cans: your dose of pure energy, always cold.' },
  },
  {
    id: 'capsulas-clasico',
    nombre: 'Cápsulas Clásico',
    linea: 'capsulas',
    imagen: 'prod-capsulas-clasico',
    presentacion: 'recorte',
    url: `${T}/inicio/538-capsulas-de-clasico-blend.html`,
    notas: {
      es: '10 cápsulas de aluminio compatibles con Nespresso. Chocolate y nueces.',
      en: '10 aluminium capsules compatible with Nespresso. Chocolate and nuts.',
    },
  },
  {
    id: 'capsulas-intenso',
    nombre: 'Cápsulas Intenso',
    linea: 'capsulas',
    imagen: 'prod-capsulas-intenso',
    presentacion: 'recorte',
    url: `${T}/inicio/539-capsulas-de-intenso-blend.html`,
    notas: {
      es: '10 cápsulas compatibles con Nespresso. Avellanas tostadas, chocolate negro y vainilla.',
      en: '10 capsules compatible with Nespresso. Toasted hazelnut, dark chocolate and vanilla.',
    },
  },
  {
    id: 'capsulas-forte',
    nombre: 'Cápsulas Forte',
    linea: 'capsulas',
    imagen: 'prod-capsulas-forte',
    presentacion: 'recorte',
    url: `${T}/inicio/540-capsulas-de-forte-blend.html`,
    notas: {
      es: '10 cápsulas compatibles con Nespresso. Chocolate oscuro y frutos rojos.',
      en: '10 capsules compatible with Nespresso. Dark chocolate and red berries.',
    },
  },
  {
    id: 'capsulas-descafeinado',
    nombre: 'Cápsulas Descafeinado',
    linea: 'capsulas',
    imagen: 'prod-capsulas-descafeinado',
    presentacion: 'recorte',
    url: `${T}/inicio/537-capsulas-de-descafeinado-blend.html`,
    notas: {
      es: '10 cápsulas compatibles con Nespresso. Dulce y con ligeras notas cítricas.',
      en: '10 capsules compatible with Nespresso. Sweet with light citrus notes.',
    },
  },
];

export const lineas: readonly (Linea | 'todos')[] = ['todos', 'region', 'casa', 'saborizado', 'nanolot', 'coldbrew', 'capsulas'];

/** Lugar que ilustra el paisaje de cada café de región. */
export const lugares: Record<string, { es: string; en: string }> = {
  ecuador: { es: 'La Mitad del Mundo, en la latitud cero.', en: 'The Middle of the World, at latitude zero.' },
  imbabura: { es: 'El volcán Imbabura y el lago San Pablo.', en: 'Imbabura volcano and San Pablo lake.' },
  amazonas: { es: 'La selva y los ríos del oriente.', en: 'The rainforest and rivers of the east.' },
  manabi: { es: 'Playas y palmeras de la costa del Pacífico.', en: 'Beaches and palm trees on the Pacific coast.' },
  loja: { es: 'Los valles del sur, tierra de músicos.', en: 'The southern valleys, land of musicians.' },
  galapagos: { es: 'Islas volcánicas en medio del Pacífico.', en: 'Volcanic islands in the middle of the Pacific.' },
  zaruma: { es: 'Un pueblo colonial en las montañas de El Oro.', en: 'A colonial town in the mountains of El Oro.' },
  vilcabamba: { es: 'El valle a los pies del cerro Mandango.', en: 'The valley at the foot of Mandango hill.' },
};
