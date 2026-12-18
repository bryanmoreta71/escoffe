import type { Idioma } from './textos';

// Datos de contacto y enlaces de EScoffee, tomados de escoffee.com. Sin backend: el sitio es estático.

export const contacto = {
  direccion: ['Ángel Barrera Mz. 410 Sl. 15', 'y Av. Miguel H. Alcívar', 'Guayaquil, Ecuador'],
  telefono: { texto: '(04) 512 1545', href: 'tel:+59345121545' },
  celular: { texto: '099 623 3333', href: 'tel:+593996233333' },
  whatsapp: '593996233333',
  correo: 'info@escoffee.com',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Angel+Barrera+y+Av.+Miguel+H.+Alcivar+Guayaquil',
  instagram: 'https://www.instagram.com/escoffee/',
  facebook: 'https://www.facebook.com/escoffee/',
  tienda: 'https://escoffee.com/shop',
  tiendaCafe: 'https://escoffee.com/shop/16-cafe',
  tiendaColdBrew: 'https://escoffee.com/shop/157-cold-brew',
  busquedaTienda: 'https://escoffee.com/shop/busqueda?s=',
  educare: 'https://escoffee.com/educare/',
  guias: 'https://escoffee.com/guias-de-elaboracion/',
  worldOfCoffee: 'https://grupofontaine.com/se-un-distribuidor/',
} as const;

/** Idiomas extra del menú del mundo (español e inglés van en la pastilla). Traducciones propias, sin Google. */
export const masIdiomas: readonly (readonly [Idioma, string])[] = [
  ['fr', 'Français'],
  ['de', 'Deutsch'],
  ['it', 'Italiano'],
  ['pt', 'Português'],
  ['nl', 'Nederlands'],
  ['sv', 'Svenska'],
  ['ru', 'Русский'],
  ['zh', '中文'],
  ['ar', 'العربية'],
];
