import { useEffect, useRef, type CSSProperties } from 'react';
import { Cabecera } from './components/Cabecera';
import { Contador } from './components/Contador';
import { Icono } from './components/Iconos';
import { Lanzamientos } from './components/Lanzamientos';
import { iniciarMovimiento } from './components/movimiento';
import { paisajes } from './components/Paisajes';
import { Taza } from './components/Taza';
import { Viaje } from './components/Viaje';
import { contacto } from './data/contenido';
import { productos } from './data/productos';
import { ProveedorIdioma, useIdioma } from './i18n';
import { img } from './img';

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

// Gotas de condensación sobre las tres latas (coordenadas en % de la foto de 790×800).
const latas = [
  [10.6, 27.3],
  [42.5, 59.2],
  [74.4, 91.1],
] as const;
const gotas = latas.flatMap(([a, b], l) =>
  Array.from({ length: 7 }, (_, i) => ({
    x: a + ((i * 37 + l * 13) % 100) * (b - a) / 100,
    y: 30 + ((i * 53 + l * 29) % 100) * 0.38,
    d: (i * 1.7 + l * 2.3) % 9,
  })),
);

function Portada() {
  const { t } = useIdioma();
  const p = t.portada;
  return (
    <section id="inicio" className="portada" aria-labelledby="portada-titulo">
      <div className="portada__texto">
        <h1 id="portada-titulo">
          <span className="portada__marca">{p.titulo}</span>
          <span className="portada__lema">{p.lema}</span>
        </h1>
        <p>{p.texto}</p>
        <div className="portada__acciones">
          <a className="boton boton--claro" href={contacto.tiendaColdBrew}>
            {p.pedir}
            <Icono nombre="flecha" />
          </a>
          <a className="enlace enlace--claro" href="#lanzamientos">
            {p.packs}
          </a>
        </div>
        <p className="portada__donde">
          {p.donde} <strong>Supermaxi</strong> <span aria-hidden="true">·</span> <strong>Megamaxi</strong>
        </p>
      </div>
      <figure className="portada__latas">
        <div className="portada__mueve" data-velocidad="0.06">
          <img src={img('portada-cold-brew')} alt={p.alt} width="790" height="800" fetchPriority="high" />
          <span className="portada__gotas" aria-hidden="true">
            {gotas.map((g, i) => (
              <i key={i} style={{ left: `${g.x}%`, top: `${g.y}%`, animationDelay: `${-g.d}s` } as CSSProperties} />
            ))}
          </span>
          <span className="portada__brillo" aria-hidden="true" />
        </div>
      </figure>
    </section>
  );
}

function FranjaRegiones() {
  const regiones = productos.filter((p) => p.linea === 'region').map((p) => p.nombre);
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

function Categorias() {
  const { t } = useIdioma();
  const Origen = paisajes.imbabura!;
  const Mundo = paisajes.ecuador!;
  const destinos = [contacto.tiendaCafe, '#proceso', '#educare', contacto.worldOfCoffee, contacto.guias];
  const fondos = [
    <img key="a" src={img('cafes-especialidad')} alt="" loading="lazy" />,
    <svg key="b" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Origen />
    </svg>,
    <img key="c" src={img('equipo')} alt="" loading="lazy" />,
    <svg key="d" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Mundo />
    </svg>,
    <img key="e" src={img('prod-nanolot-88')} alt="" loading="lazy" />,
  ];
  return (
    <section className="categorias" aria-labelledby="categorias-titulo">
      <h2 id="categorias-titulo" className="solo-lector">
        {t.categorias.titulo}
      </h2>
      <ul>
        {t.categorias.items.map((c, i) => (
          <li key={c.titulo} className="revela" style={{ '--i': i } as CSSProperties}>
            <a className="categoria" href={destinos[i]}>
              <span className="categoria__fondo">{fondos[i]}</span>
              <span className="categoria__texto">
                <strong>{c.titulo}</strong>
                <span>{c.texto}</span>
              </span>
              <Icono nombre="flecha" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Variedad() {
  const { t } = useIdioma();
  return (
    <section className="variedad" aria-labelledby="variedad-titulo">
      <div className="variedad__banda" data-velocidad="0.05">
        <img src={img('banner-variedad')} alt="" loading="lazy" />
      </div>
      <div className="variedad__texto">
        <h2 id="variedad-titulo">{t.variedad.titulo}</h2>
        <p>{t.variedad.texto}</p>
        <a className="boton boton--claro" href={contacto.tiendaCafe}>
          {t.variedad.boton}
          <Icono nombre="flecha" />
        </a>
      </div>
    </section>
  );
}

function Especialidad() {
  const { t } = useIdioma();
  const e = t.especialidad;
  return (
    <section id="especialidad" className="especialidad" aria-labelledby="especialidad-titulo">
      <div className="especialidad__texto">
        <h2 id="especialidad-titulo">{e.titulo}</h2>
        <p className="especialidad__frase">{e.mision}</p>
        <p>{e.texto}</p>
        <dl className="especialidad__datos">
          {e.datos.map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Taza etiqueta={e.taza} />
    </section>
  );
}

function Equipo() {
  const { t } = useIdioma();
  return (
    <section id="equipo" className="equipo" aria-labelledby="equipo-titulo">
      <div className="equipo__cabeza">
        <h2 id="equipo-titulo">{t.equipo.titulo}</h2>
        <p>{t.equipo.texto}</p>
      </div>
      <Foto nombre="equipo" alt={t.equipo.alt} className="equipo__foto" velocidad={0.14} />
    </section>
  );
}

function Valores() {
  const { t } = useIdioma();
  const v = t.valores;
  const cifras = [
    <Contador key="a" hasta={5} antes="+" despues=" %" />,
    <Contador key="b" hasta={3} />,
    <Contador key="c" hasta={1000000} />,
  ];
  return (
    <section id="valores" className="valores" aria-labelledby="valores-titulo">
      <div className="valores__cabeza">
        <h2 id="valores-titulo">{v.titulo}</h2>
        <p>{v.texto}</p>
      </div>
      <ol className="valores__lista">
        {v.items.map((it, i) => (
          <li key={it.titulo} className="revela" style={{ '--i': i } as CSSProperties}>
            <svg viewBox="0 0 64 64" aria-hidden="true" className="valores__grano">
              <ellipse cx="32" cy="32" rx="20" ry="27" />
              <path d="M33 7c-9 12 7 18 0 25s9 14 0 25" />
            </svg>
            <h3>{it.titulo}</h3>
            <p>{it.texto}</p>
          </li>
        ))}
      </ol>
      <dl className="cifras">
        {v.cifras.map((texto, i) => (
          <div key={i} className="revela">
            <dt>{cifras[i]}</dt>
            <dd>{texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Educare() {
  const { t } = useIdioma();
  const e = t.educare;
  return (
    <section id="educare" className="educare" aria-labelledby="educare-titulo">
      <Foto nombre="prod-nanolot-87" alt={e.alt} className="educare__foto" velocidad={0.12} />
      <div className="educare__texto">
        <h2 id="educare-titulo">{e.titulo}</h2>
        <p>{e.texto}</p>
        <ul className="cursos">
          {e.cursos.map((c) => (
            <li key={c.titulo}>
              <h3>{c.titulo}</h3>
              <p>{c.temas}</p>
            </li>
          ))}
        </ul>
        <div className="educare__acciones">
          <a className="boton boton--cereza" href={`mailto:${contacto.correo}?subject=${encodeURIComponent(e.asunto)}`}>
            {e.pedir}
          </a>
          <a className="enlace" href={contacto.educare}>
            {e.programa}
          </a>
        </div>
      </div>
    </section>
  );
}

function Contacto() {
  const { t } = useIdioma();
  const c = t.contacto;
  return (
    <section className="contacto-bloque" aria-label={c.titulo}>
      <div id="contacto" className="contacto">
        <h2>{c.titulo}</h2>
        <dl>
          <div>
            <dt>{c.direccion}</dt>
            <dd>
              <address>
                {contacto.direccion.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
              <small>{c.horario}</small>
            </dd>
          </div>
          <div>
            <dt>{c.telefono}</dt>
            <dd>
              <a href={contacto.telefono.href}>{contacto.telefono.texto}</a>
            </dd>
          </div>
          <div>
            <dt>{c.celular}</dt>
            <dd>
              <a href={contacto.celular.href}>{contacto.celular.texto}</a>
            </dd>
          </div>
          <div>
            <dt>{c.correo}</dt>
            <dd>
              <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            </dd>
          </div>
        </dl>
        <a className="boton boton--cereza" href={contacto.mapa} target="_blank" rel="noopener noreferrer">
          {c.comoLlegar}
        </a>
      </div>
      <div id="sostenible" className="sostenible">
        <img src={img('un-empaque-una-planta-blanco')} alt={t.sostenible.alt} width="1400" height="374" loading="lazy" />
        <h2>{t.sostenible.titulo}</h2>
        <p>{t.sostenible.texto}</p>
        <svg className="sostenible__brote" viewBox="0 0 120 120" aria-hidden="true">
          <path className="sostenible__tallo" d="M60 116V58" />
          <path className="sostenible__hoja" d="M60 74C40 72 26 58 26 40c18 0 32 12 34 34z" />
          <path className="sostenible__hoja sostenible__hoja--b" d="M60 62c4-20 18-32 38-32 0 20-16 32-38 32z" />
        </svg>
      </div>
    </section>
  );
}

function Redes() {
  return (
    <ul className="redes">
      <li>
        <a href={contacto.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Icono nombre="instagram" />
        </a>
      </li>
      <li>
        <a href={contacto.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <Icono nombre="facebook" />
        </a>
      </li>
    </ul>
  );
}

function Pie() {
  const { t } = useIdioma();
  return (
    <footer className="pie">
      <div className="pie__marca">
        <img src="/img/logo-escoffee.png" alt="EScoffee" width="200" height="47" loading="lazy" />
        <p>{t.pie.lema}</p>
        <p className="pie__conecta">{t.conectate}</p>
        <Redes />
      </div>
      <nav className="pie__columnas" aria-label="EScoffee">
        {t.pie.columnas.map((col) => (
          <div key={col.titulo}>
            <h2>{col.titulo}</h2>
            <ul>
              {col.enlaces.map(([texto, href]) => (
                <li key={texto}>
                  <a href={href}>{texto}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <small className="pie__derechos">
        © {new Date().getFullYear()} EScoffee · Grupo ES. {t.pie.derechos}
      </small>
    </footer>
  );
}

function WhatsApp() {
  const { t } = useIdioma();
  return (
    <a
      className="whatsapp"
      href={`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(t.whatsapp.mensaje)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.etiqueta}
    >
      <Icono nombre="whatsapp" />
      <span>{t.whatsapp.texto}</span>
    </a>
  );
}

function Pagina() {
  const { t } = useIdioma();
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => (raiz.current ? iniciarMovimiento(raiz.current) : undefined), []);

  return (
    <div ref={raiz}>
      <a className="saltar" href="#lanzamientos">
        {t.saltar}
      </a>
      <Cabecera />
      <main>
        <Portada />
        <FranjaRegiones />
        <Categorias />
        <Lanzamientos />
        <Variedad />
        <Especialidad />
        <Viaje />
        <Equipo />
        <Valores />
        <Educare />
        <Contacto />
      </main>
      <Pie />
      <WhatsApp />
    </div>
  );
}

export function App() {
  return (
    <ProveedorIdioma>
      <Pagina />
    </ProveedorIdioma>
  );
}
