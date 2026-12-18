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
  },
  {
    id: 'imbabura',
    nombre: 'Imbabura',
    linea: 'region',
    imagen: 'bolsa-imbabura-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/472-134-imbabura-specialty-blend-tostado-y-molido-350-grs-1230000000.html`,
  },
  {
    id: 'amazonas',
    nombre: 'Amazonas',
    linea: 'region',
    imagen: 'bolsa-amazonas-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/477-146-amazonas-blend-en-grano-de-350gr-1230000000.html`,
  },
  {
    id: 'manabi',
    nombre: 'Manabí',
    linea: 'region',
    imagen: 'bolsa-manabi-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/480-152-manabi-escoffee-blend-tostado-en-grano-350-g-1230000000.html`,
  },
  {
    id: 'loja',
    nombre: 'Loja',
    linea: 'region',
    imagen: 'bolsa-loja-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/473-136-loja-specialty-blend-tostado-y-molido-350-gramos-1230000000.html`,
  },
  {
    id: 'galapagos',
    nombre: 'Galápagos',
    linea: 'region',
    imagen: 'bolsa-galapagos-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/471-130-galapagos-specialty-blend-tostado-y-molido-350-gramos-1230000000.html`,
  },
  {
    id: 'zaruma',
    nombre: 'Zaruma',
    linea: 'region',
    imagen: 'bolsa-zaruma-sola',
    presentacion: 'paisaje',
    url: `${T}/cafe/476-144-zaruma-blend-en-grano-350-g-1230000000.html`,
  },
  {
    id: 'vilcabamba',
    nombre: 'Vilcabamba',
    linea: 'region',
    imagen: 'bolsa-vilcabamba-sola',
    presentacion: 'paisaje',
    url: `${T}/inicio/639-260-vilcabamba-specialty-blend.html`,
  },
  {
    id: 'clasico',
    nombre: 'Clásico Blend',
    linea: 'casa',
    imagen: 'prod-clasico',
    presentacion: 'recorte',
    url: `${T}/cafe/444-158-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
  },
  {
    id: 'intenso',
    nombre: 'Intenso Blend',
    linea: 'casa',
    imagen: 'prod-intenso',
    presentacion: 'recorte',
    url: `${T}/cafe/481-154-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
  },
  {
    id: 'forte',
    nombre: 'Forte Blend',
    linea: 'casa',
    imagen: 'prod-forte',
    presentacion: 'recorte',
    url: `${T}/cafe/482-162-cafe-soluble-liofilizado-sachet-150-gramos-1230000000.html`,
  },
  {
    id: 'descafeinado',
    nombre: 'Descafeinado Blend',
    linea: 'casa',
    imagen: 'prod-descafeinado',
    presentacion: 'recorte',
    url: `${T}/inicio/610-254-descafeinado-blend.html`,
  },
  {
    id: 'vainilla',
    nombre: 'Vainilla',
    linea: 'saborizado',
    imagen: 'prod-vainilla',
    presentacion: 'recorte',
    url: `${T}/cafe/110-saborizado-vainilla-tostado-y-molido-250-gramos-1230000000.html`,
  },
  {
    id: 'canela',
    nombre: 'Canela',
    linea: 'saborizado',
    imagen: 'prod-canela',
    presentacion: 'recorte',
    url: `${T}/cafe/111-saborizado-canela-tostado-y-molido-250-gramos-1230000000.html`,
  },
  {
    id: 'nanolot-85',
    nombre: 'Nanolot 85+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-85',
    presentacion: 'foto',
    url: `${T}/inicio/635-imbabura-ibarra.html`,
  },
  {
    id: 'nanolot-87',
    nombre: 'Nanolot 87+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-87',
    presentacion: 'foto',
    url: `${T}/inicio/634-loja-chaguarpamba.html`,
  },
  {
    id: 'nanolot-88',
    nombre: 'Nanolot 88+',
    linea: 'nanolot',
    imagen: 'prod-nanolot-88',
    presentacion: 'foto',
    url: `${T}/inicio/636-loja-saraguro.html`,
  },
  {
    id: 'cold-brew',
    nombre: 'Cold Brew',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew',
    presentacion: 'foto',
    url: `${T}/inicio/617-cold-brew.html`,
  },
  {
    id: 'cold-brew-x3',
    nombre: 'Cold Brew x3',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew-x3',
    presentacion: 'foto',
    url: `${T}/inicio/618-cold-brew-x3.html`,
  },
  {
    id: 'cold-brew-x6',
    nombre: 'Cold Brew x6',
    linea: 'coldbrew',
    imagen: 'prod-cold-brew-x6',
    presentacion: 'foto',
    url: `${T}/inicio/619-cold-brew-x6.html`,
  },
  {
    id: 'capsulas-clasico',
    nombre: 'Cápsulas Clásico',
    linea: 'capsulas',
    imagen: 'prod-capsulas-clasico',
    presentacion: 'recorte',
    url: `${T}/inicio/538-capsulas-de-clasico-blend.html`,
  },
  {
    id: 'capsulas-intenso',
    nombre: 'Cápsulas Intenso',
    linea: 'capsulas',
    imagen: 'prod-capsulas-intenso',
    presentacion: 'recorte',
    url: `${T}/inicio/539-capsulas-de-intenso-blend.html`,
  },
  {
    id: 'capsulas-forte',
    nombre: 'Cápsulas Forte',
    linea: 'capsulas',
    imagen: 'prod-capsulas-forte',
    presentacion: 'recorte',
    url: `${T}/inicio/540-capsulas-de-forte-blend.html`,
  },
  {
    id: 'capsulas-descafeinado',
    nombre: 'Cápsulas Descafeinado',
    linea: 'capsulas',
    imagen: 'prod-capsulas-descafeinado',
    presentacion: 'recorte',
    url: `${T}/inicio/537-capsulas-de-descafeinado-blend.html`,
  },
];

export const lineas: readonly (Linea | 'todos')[] = ['todos', 'region', 'casa', 'saborizado', 'nanolot', 'coldbrew', 'capsulas'];

