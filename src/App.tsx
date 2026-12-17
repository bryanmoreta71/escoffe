import { useState } from 'react';
import { Baldosa, Franja, type Patron } from './components/Baldosa';
import { contacto, cursos, lineas, pasos, type Linea } from './data/contenido';
import { filtrarCafes } from './services/cafes';

const img = (nombre: string) => `/img/${nombre}.webp`;

const enlaces = [
  { href: '#cafes', texto: 'Cafés' },
  { href: '#origen', texto: 'Del cafetal a la taza' },
  { href: '#comercio', texto: 'Comercio directo' },
  { href: '#educare', texto: 'Educare' },
  { href: '#visitanos', texto: 'Visítanos' },
];

function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="cabecera">
      <a href="#inicio" className="cabecera__logo">
        <img src="/img/logo-escoffee-blanco.png" alt="EScoffee, inicio" width="165" height="39" />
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

const mosaico: ({ area: string } & ({ patron: Patron } | { foto: string; alt: string }))[] = [
  { area: 'a', patron: 'anillo' },
  { area: 'f1', foto: 'cerezas', alt: 'Canasta llena de cerezas de café maduras' },
  { area: 'b', patron: 'media' },
  { area: 'c', patron: 'puntos' },
  { area: 'd', patron: 'ondas' },
  { area: 'f2', foto: 'caficultor', alt: 'Caficultor revisando plántulas de café' },
  { area: 'e', patron: 'cuartos' },
  { area: 'f3', foto: 'cata', alt: 'Agua caliente vertida sobre café molido en una cata' },
  { area: 'g', patron: 'circulo' },
];

function Portada() {
  return (
    <section id="inicio" className="portada">
      <div className="portada__texto">
        <h1>Democratizamos la pasión por los cafés de especialidad.</h1>
        <p>
          Café ecuatoriano 100&nbsp;% arábica, cultivado a 1.200&nbsp;metros bajo la sombra de árboles nativos y comprado
          directamente a quienes lo cosechan.
        </p>
        <div className="portada__acciones">
          <a className="boton boton--claro" href="#cafes">
            Ver los cafés
          </a>
          <a className="boton boton--borde" href="#visitanos">
            Visítanos en Guayaquil
          </a>
        </div>
      </div>
      <div className="mosaico">
        {mosaico.map((t, i) => (
          <div
            key={t.area}
            className={'foto' in t ? 'mosaico__pieza mosaico__pieza--foto' : 'mosaico__pieza'}
            style={{ gridArea: t.area, animationDelay: `${i * 70}ms` }}>
            {'patron' in t ? (
              <Baldosa patron={t.patron} />
            ) : (
              <img src={img(t.foto)} alt={t.alt} fetchPriority={t.area === 'f1' ? 'high' : undefined} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Cafes() {
  const [linea, setLinea] = useState<Linea | 'todos'>('todos');
  const lista = filtrarCafes(linea);
  return (
    <section id="cafes" className="seccion cafes" aria-labelledby="cafes-titulo">
      <div className="cafes__cabeza">
        <h2 id="cafes-titulo">Trece cafés, un país</h2>
        <p>
          Cada empaque lleva una región del Ecuador dibujada en su etiqueta. Todos son de especialidad, 100&nbsp;% arábica y
          secados al sol.
        </p>
      </div>
      <div className="filtro" role="group" aria-label="Filtrar cafés">
        {lineas.map((l) => (
          <button key={l.id} type="button" aria-pressed={linea === l.id} onClick={() => setLinea(l.id)}>
            {l.nombre}
            <span>{filtrarCafes(l.id).length}</span>
          </button>
        ))}
      </div>
      <ul className="cafes__lista" aria-live="polite">
        {lista.map((c) => (
          <li key={c.id} className="cafe">
            <img src={img(`bolsa-${c.id}`)} alt={`Empaque de café EScoffee ${c.nombre}`} width="258" height="258" loading="lazy" />
            <h3>{c.nombre}</h3>
            <p>{c.nota}</p>
          </li>
        ))}
      </ul>
      <a className="boton boton--cereza" href={contacto.tiendaCafe}>
        Comprar en la tienda en línea
      </a>
    </section>
  );
}

function Origen() {
  return (
    <section id="origen" className="seccion origen" aria-labelledby="origen-titulo">
      <div className="origen__lado">
        <h2 id="origen-titulo">Del cafetal a tu taza</h2>
        <p>
          El café se cultiva en las tierras altas andinas y en las selvas del Ecuador, sin dañar el hogar de cientos de aves.
          Así llega cada grano hasta nuestros tostadores.
        </p>
        <img src={img('granos')} alt="Granos de café recién tostados" loading="lazy" />
      </div>
      <ol className="pasos">
        {pasos.map((p) => (
          <li key={p.titulo}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Comercio() {
  return (
    <section id="comercio" className="comercio" aria-labelledby="comercio-titulo">
      <div className="comercio__inner">
        <img className="comercio__foto" src={img('artesanas')} alt="Artesanas del café junto a una cama de secado" loading="lazy" />
        <div>
          <h2 id="comercio-titulo">Comercio directo, con nombre y apellido</h2>
          <p className="comercio__intro">
            Creemos que quien hace el mejor trabajo merece el mejor precio y su propio reconocimiento. Por eso creamos ES Direct
            Trade™.
          </p>
          <dl className="cifras">
            <div>
              <dt>5&nbsp;%</dt>
              <dd>como mínimo sobre el precio habitual, pagado al productor o a su cooperativa.</dd>
            </div>
            <div>
              <dt>3 visitas</dt>
              <dd>a cada finca por temporada: antes, durante y después de la cosecha.</dd>
            </div>
            <div>
              <dt>100&nbsp;% PICO</dt>
              <dd>producido en el país de origen, para que el valor se quede donde se cultiva.</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="planta">
        <img src={img('un-empaque-una-planta')} alt="Sello Un empaque = Una planta" loading="lazy" />
        <p>
          Cada empaque con este sello planta un árbol, junto con la Fundación Redevahu. Nuestra meta es llegar a{' '}
          <strong>1.000.000 de árboles en 2030</strong>.
        </p>
      </div>
    </section>
  );
}

function Educare() {
  return (
    <section id="educare" className="seccion educare" aria-labelledby="educare-titulo">
      <div className="educare__cabeza">
        <h2 id="educare-titulo">Educare, nuestra escuela de café</h2>
        <p>
          Cursos de barismo, catación y tueste. Muchos de nuestros alumnos hoy tienen su propia cafetería, restaurante o
          servicio de catering.
        </p>
      </div>
      <ul className="cursos">
        {cursos.map((c) => (
          <li key={c.titulo} className="curso">
            <img src={img(c.foto)} alt="" loading="lazy" />
            <h3>{c.titulo}</h3>
            <ul>
              {c.temas.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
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
    </section>
  );
}

function ColdBrew() {
  return (
    <section className="cold" aria-labelledby="cold-titulo">
      <img className="cold__foto" src={img('cold-brew')} alt="Tres latas de Cold Brew EScoffee" loading="lazy" />
      <div className="cold__texto">
        <h2 id="cold-titulo">Cold Brew</h2>
        <p className="cold__lema">¡Energía pura!</p>
        <p>Nuestro café de especialidad extraído en frío, en lata y listo para llevar.</p>
        <a className="boton boton--claro" href={contacto.tiendaColdBrew}>
          Comprar Cold Brew
        </a>
      </div>
      <div className="cold__baldosas" aria-hidden="true">
        <Baldosa patron="ondas" />
        <Baldosa patron="anillo" />
      </div>
    </section>
  );
}

function Visitanos() {
  return (
    <section id="visitanos" className="seccion visitanos" aria-labelledby="visitanos-titulo">
      <h2 id="visitanos-titulo">Visítanos</h2>
      <div className="visitanos__datos">
        <address>
          {contacto.direccion.map((l) => (
            <span key={l}>{l}</span>
          ))}
          <a className="enlace" href={contacto.mapa} target="_blank" rel="noopener noreferrer">
            Cómo llegar
          </a>
        </address>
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
      </div>
    </section>
  );
}

function Pie() {
  return (
    <footer className="pie">
      <Franja />
      <div className="pie__inner">
        <img src="/img/logo-escoffee-blanco.png" alt="EScoffee" width="140" height="33" loading="lazy" />
        <p>Café ecuatoriano de especialidad desde Guayaquil, desde 2003.</p>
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
      </div>
    </footer>
  );
}

export function App() {
  return (
    <>
      <a className="saltar" href="#cafes">
        Saltar al contenido
      </a>
      <Cabecera />
      <main>
        <Portada />
        <Cafes />
        <Origen />
        <Comercio />
        <Educare />
        <ColdBrew />
        <Visitanos />
      </main>
      <Pie />
    </>
  );
}
