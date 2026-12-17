import { useEffect, useRef, useState } from 'react';
import { iniciarMovimiento } from './components/movimiento';
import { cafes, contacto, cursos, lineas, pasos, type Linea } from './data/contenido';
import { filtrarCafes } from './services/cafes';

const img = (nombre: string) => `/img/${nombre}.webp`;

const enlaces = [
  { href: '#cafes', texto: 'Cafés' },
  { href: '#proceso', texto: 'El proceso' },
  { href: '#comercio', texto: 'Comercio directo' },
  { href: '#educare', texto: 'Educare' },
  { href: '#visitanos', texto: 'Visítanos' },
];

/** Foto enmarcada que se destapa al aparecer y se desliza dentro de su marco al hacer scroll. */
function Foto({ nombre, alt, velocidad = 0.08, className = '' }: { nombre: string; alt: string; velocidad?: number; className?: string }) {
  return (
    <figure className={`foto revela ${className}`}>
      <div className="foto__mueve" data-velocidad={velocidad}>
        <img src={img(nombre)} alt={alt} loading="lazy" />
      </div>
    </figure>
  );
}

function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="cabecera">
      <a href="#inicio" className="cabecera__logo">
        <img src="/img/logo-escoffee.png" alt="EScoffee, inicio" width="150" height="36" />
      </a>
      <button
        type="button"
        className="cabecera__menu"
        aria-expanded={abierto}
        aria-controls="navegacion"
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="navegacion" className="cabecera__nav" data-abierto={abierto}>
        <ul>
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href} onClick={() => setAbierto(false)}>
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <a className="boton boton--claro" href={contacto.tienda}>
          Tienda en línea
        </a>
      </nav>
    </header>
  );
}

function Portada() {
  return (
    <section id="inicio" className="portada">
      <div className="portada__texto">
        <h1>
          <span>Café de altura,</span> <span>cosechado</span> <span>a mano.</span>
        </h1>
        <p>
          Especialidad ecuatoriana 100&nbsp;% arábica, cultivada a 1.200&nbsp;metros bajo árboles nativos y comprada
          directamente a quienes la cosechan.
        </p>
        <div className="portada__acciones">
          <a className="boton boton--claro" href="#cafes">
            Ver los cafés
          </a>
          <a className="boton boton--linea" href="#visitanos">
            Visítanos en Guayaquil
          </a>
        </div>
      </div>
      <div className="portada__fotos">
        <div className="flota flota--1" data-velocidad="0.1">
          <img src={img('cerezas')} alt="Canasta llena de cerezas de café maduras" fetchPriority="high" />
        </div>
        <div className="flota flota--2" data-velocidad="-0.2">
          <img src={img('latte')} alt="Taza de café con arte latte" />
        </div>
        <div className="flota flota--3" data-velocidad="0.32">
          <img src={img('chemex')} alt="Café filtrado en una cafetera de vidrio" />
        </div>
      </div>
    </section>
  );
}

const regiones = cafes.filter((c) => c.linea === 'region').map((c) => c.nombre);

function FranjaRegiones() {
  return (
    <div className="regiones" aria-hidden="true">
      <div className="regiones__pista" data-franja>
        {[...regiones, ...regiones].map((r, i) => (
          <span key={i}>
            {r}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

function Historia() {
  return (
    <section className="historia" aria-labelledby="historia-titulo">
      <h2 id="historia-titulo" className="historia__frase">
        Desde 2003 conectamos a los artesanos del café ecuatoriano con quienes lo disfrutan. Sin ellos y sin ustedes, nada
        de esto sería posible.
      </h2>
      <Foto nombre="espresso" alt="Espresso cayendo en una taza blanca" className="historia__foto historia__foto--a" velocidad={0.1} />
      <dl className="historia__datos">
        <div>
          <dt>1.200 m</dt>
          <dd>de altura, bajo la sombra de árboles nativos</dd>
        </div>
        <div>
          <dt>100&nbsp;%</dt>
          <dd>arábica SHB, secado al sol</dd>
        </div>
        <div>
          <dt>13</dt>
          <dd>cafés, de la selva a las islas</dd>
        </div>
      </dl>
    </section>
  );
}

function Equipo() {
  return (
    <section className="equipo" aria-labelledby="equipo-titulo">
      <div className="equipo__cabeza">
        <h2 id="equipo-titulo">Nuestro equipo</h2>
        <p>Detrás de cada empaque hay un equipo en Guayaquil que cuida el café desde la finca hasta tu taza.</p>
      </div>
      <Foto nombre="equipo" alt="El equipo de EScoffee reunido en su celebración de Navidad" className="equipo__foto" velocidad={0.14} />
    </section>
  );
}

function Cafes() {
  const [linea, setLinea] = useState<Linea | 'todos'>('todos');
  const carrusel = useRef<HTMLUListElement>(null);
  const lista = filtrarCafes(linea);
  const mover = (dir: 1 | -1) => carrusel.current?.scrollBy({ left: dir * carrusel.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="cafes" className="cafes" aria-labelledby="cafes-titulo">
      <div className="cafes__cabeza">
        <h2 id="cafes-titulo">Trece cafés, un mapa del Ecuador</h2>
        <p>Cada empaque lleva dibujada su región: la llama de Imbabura, el tucán del Amazonas, la tortuga de Galápagos.</p>
      </div>
      <div className="cafes__controles">
        <div className="filtro" role="group" aria-label="Filtrar cafés">
          {lineas.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={linea === l.id}
              onClick={() => {
                setLinea(l.id);
                if (carrusel.current) carrusel.current.scrollLeft = 0;
              }}
            >
              {l.nombre}
              <span>{filtrarCafes(l.id).length}</span>
            </button>
          ))}
        </div>
        <div className="flechas">
          <button type="button" onClick={() => mover(-1)} aria-label="Cafés anteriores">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" onClick={() => mover(1)} aria-label="Más cafés">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <ul className="carrusel" ref={carrusel} aria-live="polite">
        {lista.map((c) => (
          <li key={c.id} className="cafe">
            <div className="cafe__fondo">
              <img src={img(`bolsa-${c.id}`)} alt={`Empaque de café EScoffee ${c.nombre}`} width="258" height="258" loading="lazy" />
            </div>
            <h3>{c.nombre}</h3>
            <p>{c.nota}</p>
          </li>
        ))}
      </ul>
      <a className="boton boton--cereza cafes__comprar" href={contacto.tiendaCafe}>
        Comprar en la tienda en línea
      </a>
    </section>
  );
}

function Proceso() {
  const [activo, setActivo] = useState(0);
  const lista = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = lista.current?.querySelectorAll('li');
    if (!items || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((li) => obs.observe(li));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="proceso" className="proceso" aria-labelledby="proceso-titulo">
      <div className="proceso__media" aria-hidden="true">
        {pasos.map((p, i) => (
          <img key={p.titulo} src={img(p.foto)} alt="" loading="lazy" data-activo={i === activo} />
        ))}
        <span className="proceso__contador">
          {activo + 1}/{pasos.length}
        </span>
      </div>
      <div className="proceso__texto">
        <h2 id="proceso-titulo">Del cafetal a tu taza</h2>
        <ol ref={lista}>
          {pasos.map((p, i) => (
            <li key={p.titulo} data-i={i} data-activo={i === activo}>
              <img className="proceso__movil" src={img(p.foto)} alt={p.alt} loading="lazy" />
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Comercio() {
  return (
    <section id="comercio" className="comercio" aria-labelledby="comercio-titulo">
      <div className="comercio__cabeza">
        <h2 id="comercio-titulo">Comercio directo, con nombre y apellido</h2>
        <p>
          Quien hace el mejor trabajo merece el mejor precio y su propio reconocimiento. Por eso creamos ES Direct Trade™ y
          todo lo producimos en el país de origen, para que el valor se quede donde se cultiva.
        </p>
      </div>
      <dl className="cifras">
        <div className="revela">
          <dt>+5&nbsp;%</dt>
          <dd>como mínimo sobre el precio habitual, pagado al productor o a su cooperativa.</dd>
        </div>
        <div className="revela">
          <dt>3</dt>
          <dd>visitas a cada finca por temporada: antes, durante y después de la cosecha.</dd>
        </div>
        <div className="revela">
          <dt>1.000.000</dt>
          <dd>de árboles plantados en 2030: la meta junto a la Fundación Redevahu.</dd>
        </div>
      </dl>
      <div className="sello">
        <img src={img('un-empaque-una-planta')} alt="Sello Un empaque = Una planta" loading="lazy" />
        <p>Cada empaque con este sello planta un árbol tropical.</p>
      </div>
    </section>
  );
}

function Educare() {
  return (
    <section id="educare" className="educare" aria-labelledby="educare-titulo">
      <Foto nombre="latte" alt="Arte latte vertido en una taza" className="educare__foto" velocidad={0.12} />
      <div className="educare__texto">
        <h2 id="educare-titulo">Educare, la escuela</h2>
        <p>
          Barismo, catación y tueste. Muchos de nuestros alumnos hoy tienen su propia cafetería, restaurante o servicio de
          catering.
        </p>
        <ul className="cursos">
          {cursos.map((c) => (
            <li key={c.titulo}>
              <h3>{c.titulo}</h3>
              <p>{c.temas.join(', ')}.</p>
            </li>
          ))}
        </ul>
        <div className="educare__acciones">
          <a className="boton boton--cereza" href={`mailto:${contacto.correo}?subject=Cursos%20Educare`}>
            Pedir fechas y precios
          </a>
          <a className="enlace" href={contacto.educare}>
            Ver el programa completo
          </a>
        </div>
      </div>
    </section>
  );
}

function ColdBrew() {
  return (
    <section className="cold" aria-labelledby="cold-titulo">
      <div className="cold__texto">
        <h2 id="cold-titulo">Cold Brew</h2>
        <p className="cold__lema">¡Energía pura!</p>
        <p>Nuestro café de especialidad extraído en frío, en lata y listo para llevar.</p>
        <a className="boton boton--claro" href={contacto.tiendaColdBrew}>
          Comprar Cold Brew
        </a>
      </div>
      <Foto nombre="cold-brew" alt="Tres latas de Cold Brew EScoffee" className="cold__foto" velocidad={0.1} />
    </section>
  );
}

function Visitanos() {
  return (
    <section id="visitanos" className="visitanos" aria-labelledby="visitanos-titulo">
      <h2 id="visitanos-titulo">Visítanos</h2>
      <address className="visitanos__direccion">
        {contacto.direccion.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </address>
      <div className="visitanos__datos">
        <div>
          <h3>Horario</h3>
          <p>{contacto.horario}</p>
        </div>
        <div>
          <h3>Escríbenos o llámanos</h3>
          <p>
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            <a href={contacto.telefono.href}>Teléfono {contacto.telefono.texto}</a>
            <a href={contacto.celular.href}>Celular {contacto.celular.texto}</a>
          </p>
        </div>
        <div>
          <a className="boton boton--cereza" href={contacto.mapa} target="_blank" rel="noopener noreferrer">
            Cómo llegar
          </a>
        </div>
      </div>
    </section>
  );
}

function Pie() {
  return (
    <footer className="pie">
      <img src="/img/logo-escoffee.png" alt="EScoffee" width="200" height="47" loading="lazy" />
      <p>Café ecuatoriano de especialidad. Guayaquil, desde 2003.</p>
      <ul>
        <li>
          <a href={contacto.instagram} rel="noopener noreferrer">
            Instagram
          </a>
        </li>
        <li>
          <a href={contacto.facebook} rel="noopener noreferrer">
            Facebook
          </a>
        </li>
        <li>
          <a href={contacto.tienda}>Tienda en línea</a>
        </li>
      </ul>
      <small>© {new Date().getFullYear()} EScoffee. Todos los derechos reservados.</small>
    </footer>
  );
}

export function App() {
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => (raiz.current ? iniciarMovimiento(raiz.current) : undefined), []);

  return (
    <div ref={raiz}>
      <a className="saltar" href="#cafes">
        Saltar al contenido
      </a>
      <Cabecera />
      <main>
        <Portada />
        <FranjaRegiones />
        <Historia />
        <Equipo />
        <Cafes />
        <Proceso />
        <Comercio />
        <Educare />
        <ColdBrew />
        <Visitanos />
      </main>
      <Pie />
    </div>
  );
}
