// Contenido tomado de escoffee.com (inicio, nuestros cafés, origen del café,
// responsabilidad social, Educare y contacto). Sin backend: el sitio es estático.

export type Linea = 'region' | 'casa' | 'saborizado';

export interface Cafe {
  id: string;
  nombre: string;
  linea: Linea;
  /** Lo que muestra la ilustración de la etiqueta del empaque. */
  nota: string;
}

export const cafes: readonly Cafe[] = [
  { id: 'ecuador', nombre: 'Ecuador', linea: 'region', nota: 'Nuestro café de bandera.' },
  { id: 'imbabura', nombre: 'Imbabura', linea: 'region', nota: 'La llama de los Andes del norte.' },
  { id: 'amazonas', nombre: 'Amazonas', linea: 'region', nota: 'El tucán de la selva oriental.' },
  { id: 'manabi', nombre: 'Manabí', linea: 'region', nota: 'El sombrero de paja toquilla. Aquí empezó el café ecuatoriano, en 1860.' },
  { id: 'loja', nombre: 'Loja', linea: 'region', nota: 'La guitarra de la capital musical del país.' },
  { id: 'galapagos', nombre: 'Galápagos', linea: 'region', nota: 'La tortuga gigante de las islas.' },
  { id: 'zaruma', nombre: 'Zaruma', linea: 'region', nota: 'Tierra de oro y de café de altura.' },
  { id: 'vilcabamba', nombre: 'Vilcabamba', linea: 'region', nota: 'El valle de la longevidad.' },
  { id: 'clasico', nombre: 'Clásico Blend', linea: 'casa', nota: 'Suave y balanceado, para todos los días.' },
  { id: 'intenso', nombre: 'Intenso Blend', linea: 'casa', nota: 'Más cuerpo y más carácter en la taza.' },
  { id: 'forte', nombre: 'Forte Blend', linea: 'casa', nota: 'El más fuerte de la casa.' },
  { id: 'descafeinado', nombre: 'Descafeinado Blend', linea: 'casa', nota: 'Ligero y delicado, a cualquier hora.' },
  { id: 'vainilla', nombre: 'Vainilla', linea: 'saborizado', nota: 'Café de especialidad con la flor de vainilla.' },
];

export const lineas: readonly { id: Linea | 'todos'; nombre: string }[] = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'region', nombre: 'Por región' },
  { id: 'casa', nombre: 'Blends de la casa' },
  { id: 'saborizado', nombre: 'Saborizados' },
];

export const pasos = [
  {
    titulo: 'Siembra',
    foto: 'caficultor',
    alt: 'Caficultor revisando plántulas de café',
    texto: 'La semilla germina entre 45 y 50 días. A los brotes les dicen fósforos; cuando salen las primeras hojas, chapolas.',
  },
  {
    titulo: 'Cosecha a mano',
    foto: 'cerezas',
    alt: 'Canasta llena de cerezas de café maduras',
    texto: 'Cada cereza se recoge una por una, solo cuando alcanza un rojo intenso. La pulpa vuelve a la tierra como abono.',
  },
  {
    titulo: 'Reposo y secado al sol',
    foto: 'artesanas',
    alt: 'Artesanas del café junto a una cama de secado',
    texto: 'El grano reposa 24 horas en agua fría de montaña y luego se seca al aire libre, de 15 días a más de un mes, volteándolo una y otra vez.',
  },
  {
    titulo: 'Clasificación y tueste',
    foto: 'granos',
    alt: 'Granos de café recién tostados',
    texto: 'Separamos los granos por forma y tamaño para que tuesten parejo. En ese cuarto de hora se forman unas 800 sustancias de sabor y aroma.',
  },
  {
    titulo: 'En tu taza',
    foto: 'cata',
    alt: 'Agua caliente vertida sobre café molido en una cata',
    texto: 'Intenso aroma, acidez brillante, cuerpo balanceado y un ligero toque de chocolate.',
  },
] as const;

export const cursos = [
  {
    titulo: 'Espresso y cappuccino',
    foto: 'espresso',
    temas: ['Sub-extracción y sobre-extracción', 'La leche y su emulsión', 'Práctica en máquina'],
  },
  {
    titulo: 'Métodos de filtrado',
    foto: 'chemex',
    temas: ['La calidad del agua', 'Métodos por vertido', 'Práctica de brewing'],
  },
  {
    titulo: 'Arte latte',
    foto: 'latte',
    temas: ['Vertido libre', 'Técnica etching con chocolate', 'Diseños para tazas de 6 y 8 oz'],
  },
  {
    titulo: 'Catación y tueste',
    foto: 'cata',
    temas: ['Cafés del Ecuador', 'Formato de cata SCA', 'Tueste de muestras'],
  },
] as const;

export const contacto = {
  direccion: ['Ángel Barrera Mz. 410 Sl. 15', 'y Av. Miguel H. Alcívar', 'Guayaquil, Ecuador'],
  horario: 'Lunes a viernes, de 09:00 a 18:00',
  telefono: { texto: '(04) 512 1545', href: 'tel:+59345121545' },
  celular: { texto: '099 623 3333', href: 'tel:+593996233333' },
  correo: 'info@escoffee.com',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Angel+Barrera+y+Av.+Miguel+H.+Alcivar+Guayaquil',
  instagram: 'https://www.instagram.com/escoffee/',
  facebook: 'https://www.facebook.com/escoffee/',
  tienda: 'https://escoffee.com/shop',
  tiendaCafe: 'https://escoffee.com/shop/16-cafe',
  tiendaColdBrew: 'https://escoffee.com/shop/157-cold-brew',
  educare: 'https://escoffee.com/educare/',
} as const;
