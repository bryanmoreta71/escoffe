// Todos los textos visibles, en español (original de escoffee.com) e inglés.
// `en` debe tener exactamente la misma forma que `es`: TypeScript lo comprueba.

import type { Linea } from './productos';

const es = {
  meta: {
    titulo: 'EScoffee · Café ecuatoriano de especialidad',
    descripcion:
      'Café 100 % arábica de especialidad, cultivado en Ecuador y comprado directo a los artesanos. Cold Brew, Nanolot, Educare y tienda en línea.',
  },
  saltar: 'Saltar al contenido',
  nav: {
    inicio: 'Inicio',
    escoffee: 'EScoffee',
    origen: 'Origen del café',
    guia: 'Guía del café',
    productos: 'Nuestros productos',
    educare: 'Educare',
    tienda: 'Tienda',
    grupo: 'Grupo ES',
    sobre: 'Sobre nosotros',
    equipo: 'Nuestro equipo',
    artesanos: 'Artesanos',
    responsabilidad: 'Responsabilidad social',
    contacto: 'Contáctenos',
    buscar: 'Buscar',
    abrirMenu: 'Abrir el menú',
    cerrarMenu: 'Cerrar el menú',
    idioma: 'Idioma',
    masIdiomas: 'Más idiomas',
    traduccion: 'Traducción automática de Google',
    tiendaEnLinea: 'Tienda en línea',
    menu: 'Menú',
  },
  portada: {
    titulo: 'Cold Brew',
    lema: '¡Energía pura!',
    texto: 'Disfruta la intensidad y suavidad de nuestro café de especialidad extraído en frío, listo para energizarte.',
    pedir: 'Haz tu pedido',
    packs: 'Packs de 3 y 6 latas',
    donde: 'Encuéntralo en',
    alt: 'Tres latas de Cold Brew EScoffee sobre fondo rojo',
  },
  categorias: {
    titulo: 'Todo EScoffee en un vistazo',
    items: [
      { titulo: 'Café de especialidad', texto: 'Todos nuestros cafés' },
      { titulo: 'Origen único', texto: 'Cuidamos cada detalle en la producción' },
      { titulo: 'Educare', texto: '¡Educamos en café!' },
      { titulo: 'World of Coffee', texto: '¡Una deliciosa e inolvidable experiencia!' },
      { titulo: 'Guías de elaboración', texto: 'Afina tus habilidades' },
    ],
  },
  lanzamientos: {
    titulo: 'Nuevos lanzamientos',
    texto: 'Cafés de región, blends de la casa, Nanolot de serie limitada y Cold Brew. Se deslizan solos; pasa el cursor para detenerlos.',
    lineas: {
      todos: 'Todos',
      region: 'Por región',
      casa: 'Blends',
      saborizado: 'Saborizados',
      nanolot: 'Nanolot',
      coldbrew: 'Cold Brew',
      capsulas: 'Cápsulas',
    } satisfies Record<Linea | 'todos', string>,
    filtrar: 'Filtrar cafés',
    comprar: 'Comprar',
    anteriores: 'Cafés anteriores',
    siguientes: 'Más cafés',
    pausar: 'Pausar el paso automático',
    reanudar: 'Reanudar el paso automático',
    empaque: 'Empaque de',
    sobre: 'sobre una ilustración de',
  },
  variedad: {
    titulo: 'Variedad de cafés',
    texto: 'Encuentra el café que se adapte a tu gusto.',
    boton: 'Comprar',
  },
  especialidad: {
    titulo: 'Café ecuatoriano de especialidad',
    texto:
      'Nuestro objetivo es hacer de nuestro café una experiencia memorable: el más fino café 100 % arábica, para que prepares y disfrutes un café incomparable.',
    mision:
      'Democratizamos la pasión por los cafés de especialidad siendo la marca referente, creando valor para nuestros artesanos y clientes, educando en cada sorbo.',
    datos: [
      ['1.200 m', 'de altura, bajo la sombra de árboles nativos'],
      ['100 %', 'arábica, secado al sol'],
      ['2003', 'el año en que empezamos, en Guayaquil'],
    ],
    taza: 'Pasa el cursor y revuelve el capuchino',
  },
  viaje: {
    titulo: 'Del cafetal a tu taza',
    ilustracion: 'Ilustración',
    etapas: [
      {
        titulo: 'La cereza',
        texto: 'Crece a 1.200 metros, bajo la sombra de árboles nativos. Se recoge a mano, una por una, cuando alcanza un rojo intenso.',
      },
      {
        titulo: 'Dos semillas',
        texto: 'Dentro de cada cereza hay dos granos, planos por un lado y redondos por el otro. La pulpa vuelve a la tierra como abono.',
      },
      {
        titulo: 'Secado al sol',
        texto: 'El grano reposa 24 horas en agua fría de montaña y se seca al aire libre, de 15 días a más de un mes.',
      },
      {
        titulo: 'Tueste',
        texto: 'Un cuarto de hora decisivo: ahí se forman unas 800 sustancias responsables del sabor y el aroma.',
      },
      { titulo: 'En tu taza', texto: 'Intenso aroma, acidez brillante, cuerpo balanceado y un ligero toque de chocolate.' },
    ],
  },
  equipo: {
    titulo: 'Nuestro equipo',
    texto: 'Detrás de cada empaque hay un equipo en Guayaquil que cuida el café desde la finca hasta tu taza.',
    alt: 'El equipo de EScoffee reunido en su celebración de Navidad',
  },
  valores: {
    titulo: 'Las semillas del café',
    texto:
      'Quien hace el mejor trabajo merece el mejor precio y su propio reconocimiento. Por eso creamos ES Direct Trade™ y todo lo producimos en el país de origen.',
    items: [
      { titulo: 'Comercio directo', texto: 'Compramos directo a los artesanos y pagamos sobre el precio habitual.' },
      { titulo: 'En temporada, cafés frescos', texto: 'Tostamos por cosecha para que cada café llegue en su mejor momento.' },
      { titulo: 'Nos esforzamos por lo mejor', texto: 'Visitamos cada finca antes, durante y después de la cosecha.' },
    ],
    cifras: [
      'como mínimo sobre el precio habitual, pagado al productor o a su cooperativa.',
      'visitas a cada finca por temporada: antes, durante y después de la cosecha.',
      'de árboles plantados en 2030: la meta junto a la Fundación Redevahu.',
    ],
  },
  educare: {
    titulo: 'Educare, la escuela',
    texto: 'Barismo, catación y tueste. Muchos de nuestros alumnos hoy tienen su propia cafetería, restaurante o servicio de catering.',
    cursos: [
      { titulo: 'Espresso y cappuccino', temas: 'Sub-extracción y sobre-extracción, la leche y su emulsión, práctica en máquina.' },
      { titulo: 'Métodos de filtrado', temas: 'La calidad del agua, métodos por vertido, práctica de brewing.' },
      { titulo: 'Arte latte', temas: 'Vertido libre, técnica etching con chocolate, diseños para tazas de 6 y 8 oz.' },
      { titulo: 'Catación y tueste', temas: 'Cafés del Ecuador, formato de cata SCA, tueste de muestras.' },
    ],
    pedir: 'Pedir fechas y precios',
    programa: 'Ver el programa completo',
    alt: 'Café Nanolot servido en una jarra de vidrio junto a su empaque',
    asunto: 'Cursos Educare',
  },
  contacto: {
    titulo: 'Contacto',
    telefono: 'Teléfono',
    celular: 'Celular',
    correo: 'Correo',
    direccion: 'Dirección',
    horario: 'Lunes a viernes, de 09:00 a 18:00',
    comoLlegar: 'Cómo llegar',
  },
  sostenible: {
    titulo: 'Desarrollo sostenible',
    texto: 'Un empaque = una planta: cada empaque con este sello planta un árbol tropical, junto a la Fundación Redevahu.',
    alt: 'Sello Un empaque = Una planta',
  },
  conectate: 'Conéctate con nosotros',
  pie: {
    lema: 'Café ecuatoriano de especialidad. Guayaquil, desde 2003.',
    columnas: [
      {
        titulo: 'Educare/ES',
        enlaces: [
          ['Sobre nosotros', '#especialidad'],
          ['Nuestra historia', '#especialidad'],
          ['Nuestro equipo', '#equipo'],
          ['Guías de recetas de café', 'https://escoffee.com/guias-de-elaboracion/'],
          ['Artesanos', '#valores'],
          ['Preguntas más frecuentes', '#contacto'],
        ],
      },
      {
        titulo: 'EScoffee',
        enlaces: [
          ['Educare', '#educare'],
          ['Guía del café', '#proceso'],
          ['Nuestros cafés', '#lanzamientos'],
          ['Tazas y más', 'https://escoffee.com/shop'],
          ['Eventos', '#educare'],
        ],
      },
      {
        titulo: 'Tienda',
        enlaces: [
          ['Club Nanolot', '#lanzamientos'],
          ['World of Coffee', 'https://grupofontaine.com/se-un-distribuidor/'],
          ['Colección Cold Brew', 'https://escoffee.com/shop/157-cold-brew'],
          ['Canjee su regalo', 'https://escoffee.com/contactenos/'],
          ['Política de devolución', 'https://escoffee.com/contactenos/'],
        ],
      },
      {
        titulo: 'Empresa',
        enlaces: [
          ['Contáctanos', '#contacto'],
          ['Nuestras ubicaciones', '#contacto'],
        ],
      },
    ],
    derechos: 'Todos los derechos reservados.',
  },
  whatsapp: {
    texto: '¿Quieres más información?',
    mensaje: 'Hola EScoffee, quisiera más información.',
    etiqueta: 'Escríbenos por WhatsApp',
  },
  buscador: {
    titulo: 'Buscar en EScoffee',
    placeholder: 'Un café, una región, una sección…',
    cafes: 'Cafés',
    secciones: 'Secciones',
    sinResultados: 'No hay resultados en esta página.',
    enTienda: 'Buscar en la tienda en línea',
    cerrar: 'Cerrar el buscador',
  },
};

export type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'EScoffee · Ecuadorian specialty coffee',
    descripcion:
      '100% arabica specialty coffee, grown in Ecuador and bought directly from the growers. Cold Brew, Nanolot, Educare and online shop.',
  },
  saltar: 'Skip to content',
  nav: {
    inicio: 'Home',
    escoffee: 'EScoffee',
    origen: 'Coffee origin',
    guia: 'Coffee guide',
    productos: 'Our products',
    educare: 'Educare',
    tienda: 'Shop',
    grupo: 'Grupo ES',
    sobre: 'About us',
    equipo: 'Our team',
    artesanos: 'Growers',
    responsabilidad: 'Social responsibility',
    contacto: 'Contact us',
    buscar: 'Search',
    abrirMenu: 'Open the menu',
    cerrarMenu: 'Close the menu',
    idioma: 'Language',
    masIdiomas: 'More languages',
    traduccion: 'Google automatic translation',
    tiendaEnLinea: 'Online shop',
    menu: 'Menu',
  },
  portada: {
    titulo: 'Cold Brew',
    lema: 'Pure energy!',
    texto: 'Enjoy the intensity and smoothness of our cold-extracted specialty coffee, ready to energise you.',
    pedir: 'Order now',
    packs: 'Packs of 3 and 6 cans',
    donde: 'Find it at',
    alt: 'Three cans of EScoffee Cold Brew on a red background',
  },
  categorias: {
    titulo: 'All of EScoffee at a glance',
    items: [
      { titulo: 'Specialty coffee', texto: 'All our coffees' },
      { titulo: 'Single origin', texto: 'We care for every detail of production' },
      { titulo: 'Educare', texto: 'We teach coffee!' },
      { titulo: 'World of Coffee', texto: 'A delicious, unforgettable experience!' },
      { titulo: 'Brewing guides', texto: 'Sharpen your skills' },
    ],
  },
  lanzamientos: {
    titulo: 'New releases',
    texto: 'Regional coffees, house blends, limited-series Nanolot and Cold Brew. They slide on their own; hover to stop them.',
    lineas: {
      todos: 'All',
      region: 'By region',
      casa: 'Blends',
      saborizado: 'Flavoured',
      nanolot: 'Nanolot',
      coldbrew: 'Cold Brew',
      capsulas: 'Capsules',
    },
    filtrar: 'Filter coffees',
    comprar: 'Buy',
    anteriores: 'Previous coffees',
    siguientes: 'More coffees',
    pausar: 'Pause autoplay',
    reanudar: 'Resume autoplay',
    empaque: 'Bag of',
    sobre: 'on an illustration of',
  },
  variedad: {
    titulo: 'A variety of coffees',
    texto: 'Find the coffee that suits your taste.',
    boton: 'Shop',
  },
  especialidad: {
    titulo: 'Ecuadorian specialty coffee',
    texto:
      'Our goal is to make our coffee a memorable experience: the finest 100% arabica coffee, so you can brew and enjoy a coffee like no other.',
    mision:
      'We democratise the passion for specialty coffee as the benchmark brand, creating value for our growers and customers and educating with every sip.',
    datos: [
      ['1,200 m', 'above sea level, in the shade of native trees'],
      ['100%', 'arabica, sun-dried'],
      ['2003', 'the year we started, in Guayaquil'],
    ],
    taza: 'Hover to stir the cappuccino',
  },
  viaje: {
    titulo: 'From the farm to your cup',
    ilustracion: 'Illustration',
    etapas: [
      {
        titulo: 'The cherry',
        texto: 'It grows at 1,200 metres in the shade of native trees, and is picked by hand, one by one, once it turns deep red.',
      },
      {
        titulo: 'Two seeds',
        texto: 'Inside each cherry are two beans, flat on one side and round on the other. The pulp goes back to the soil as fertiliser.',
      },
      {
        titulo: 'Sun-dried',
        texto: 'The beans rest 24 hours in cold mountain water and dry in the open air for 15 days to over a month.',
      },
      {
        titulo: 'Roasting',
        texto: 'A decisive quarter of an hour: about 800 compounds responsible for flavour and aroma are formed.',
      },
      { titulo: 'In your cup', texto: 'Intense aroma, bright acidity, a balanced body and a light touch of chocolate.' },
    ],
  },
  equipo: {
    titulo: 'Our team',
    texto: 'Behind every bag is a team in Guayaquil that looks after the coffee from the farm to your cup.',
    alt: 'The EScoffee team together at their Christmas celebration',
  },
  valores: {
    titulo: 'The seeds of coffee',
    texto:
      'Whoever does the best work deserves the best price and recognition. That is why we created ES Direct Trade™ and produce everything in the country of origin.',
    items: [
      { titulo: 'Direct trade', texto: 'We buy directly from the growers and pay above the usual price.' },
      { titulo: 'Fresh, in season', texto: 'We roast by harvest so every coffee arrives at its best.' },
      { titulo: 'We strive for the best', texto: 'We visit every farm before, during and after the harvest.' },
    ],
    cifras: [
      'at least above the usual price, paid to the grower or their cooperative.',
      'visits to every farm each season: before, during and after the harvest.',
      'trees planted by 2030: our goal with the Redevahu Foundation.',
    ],
  },
  educare: {
    titulo: 'Educare, the school',
    texto: 'Barista skills, cupping and roasting. Many of our students now run their own café, restaurant or catering service.',
    cursos: [
      { titulo: 'Espresso and cappuccino', temas: 'Under- and over-extraction, milk and its emulsion, hands-on machine practice.' },
      { titulo: 'Filter methods', temas: 'Water quality, pour-over methods, brewing practice.' },
      { titulo: 'Latte art', temas: 'Free pour, chocolate etching, designs for 6 and 8 oz cups.' },
      { titulo: 'Cupping and roasting', temas: 'Coffees of Ecuador, SCA cupping form, sample roasting.' },
    ],
    pedir: 'Ask for dates and prices',
    programa: 'See the full programme',
    alt: 'Nanolot coffee served in a glass carafe next to its bag',
    asunto: 'Educare courses',
  },
  contacto: {
    titulo: 'Contact',
    telefono: 'Phone',
    celular: 'Mobile',
    correo: 'Email',
    direccion: 'Address',
    horario: 'Monday to Friday, 09:00 to 18:00',
    comoLlegar: 'Get directions',
  },
  sostenible: {
    titulo: 'Sustainable development',
    texto: 'One bag = one plant: every bag with this seal plants a tropical tree, together with the Redevahu Foundation.',
    alt: 'One Bag = One Plant seal',
  },
  conectate: 'Connect with us',
  pie: {
    lema: 'Ecuadorian specialty coffee. Guayaquil, since 2003.',
    columnas: [
      {
        titulo: 'Educare/ES',
        enlaces: [
          ['About us', '#especialidad'],
          ['Our story', '#especialidad'],
          ['Our team', '#equipo'],
          ['Coffee recipe guides', 'https://escoffee.com/guias-de-elaboracion/'],
          ['Growers', '#valores'],
          ['FAQ', '#contacto'],
        ],
      },
      {
        titulo: 'EScoffee',
        enlaces: [
          ['Educare', '#educare'],
          ['Coffee guide', '#proceso'],
          ['Our coffees', '#lanzamientos'],
          ['Mugs and more', 'https://escoffee.com/shop'],
          ['Events', '#educare'],
        ],
      },
      {
        titulo: 'Shop',
        enlaces: [
          ['Nanolot Club', '#lanzamientos'],
          ['World of Coffee', 'https://grupofontaine.com/se-un-distribuidor/'],
          ['Cold Brew collection', 'https://escoffee.com/shop/157-cold-brew'],
          ['Redeem your gift', 'https://escoffee.com/contactenos/'],
          ['Returns policy', 'https://escoffee.com/contactenos/'],
        ],
      },
      {
        titulo: 'Company',
        enlaces: [
          ['Contact us', '#contacto'],
          ['Our locations', '#contacto'],
        ],
      },
    ],
    derechos: 'All rights reserved.',
  },
  whatsapp: {
    texto: 'Want more information?',
    mensaje: 'Hello EScoffee, I would like more information.',
    etiqueta: 'Message us on WhatsApp',
  },
  buscador: {
    titulo: 'Search EScoffee',
    placeholder: 'A coffee, a region, a section…',
    cafes: 'Coffees',
    secciones: 'Sections',
    sinResultados: 'No results on this page.',
    enTienda: 'Search the online shop',
    cerrar: 'Close search',
  },
};

export const textos = { es, en };
export type Idioma = keyof typeof textos;
