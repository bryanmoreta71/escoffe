import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { lineas, lugares, type Linea, type Producto } from '../data/productos';
import { useIdioma } from '../i18n';
import { img } from '../img';
import { filtrarCafes } from '../services/cafes';
import { Icono } from './Iconos';
import { paisajes } from './Paisajes';

// Fila de cartas que avanza sola, una carta cada INTERVALO. Se detiene con el botón de pausa,
// con el puntero o el foco sobre las cartas, fuera de pantalla y con movimiento reducido.
// El desplazamiento es el nativo (dedo, rueda, teclado).

const INTERVALO = 3.6; // segundos

/** Siguiente posición de la fila: una carta más, o vuelta al principio al llegar al final. */
export function siguiente(izquierda: number, paso: number, maximo: number): number {
  return izquierda >= maximo - 4 ? 0 : Math.min(maximo, izquierda + paso);
}

function Escena({ p }: { p: Producto }) {
  const { idioma, t } = useIdioma();
  if (p.presentacion === 'foto') {
    return <img className="carta__foto" src={img(p.imagen)} alt={p.nombre} loading="lazy" />;
  }
  const Paisaje = p.presentacion === 'paisaje' ? paisajes[p.id] : undefined;
  const lugar = lugares[p.id]?.[idioma];
  return (
    <svg viewBox="0 0 800 800" role="img" aria-label={`${t.lanzamientos.empaque} ${p.nombre}${lugar ? ` ${t.lanzamientos.sobre}: ${lugar}` : ''}`}>
      {Paisaje ? <Paisaje /> : <Estudio linea={p.linea} />}
      <defs>
        <radialGradient id={`sombra-${p.id}`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.42" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="400" cy="748" rx="200" ry="24" fill={`url(#sombra-${p.id})`} />
      <g className="carta__bolsa">
        <image href={img(p.imagen)} x="190" y="380" width="420" height="368" preserveAspectRatio="xMidYMax meet" />
      </g>
    </svg>
  );
}

/** Fondo de estudio para los productos sin paisaje: luz suave, granos que flotan y la marca de agua ES. */
function Estudio({ linea }: { linea: Linea }) {
  const tonos: Partial<Record<Linea, [string, string]>> = {
    casa: ['#f6ece2', '#d9bfa6'],
    saborizado: ['#fbeee8', '#e7b9ad'],
    capsulas: ['#eef0f3', '#b9c0cc'],
  };
  const [claro, oscuro] = tonos[linea] ?? ['#f3eef0', '#d8c6cc'];
  const id = `estudio-${linea}`;
  return (
    <>
      <defs>
        <radialGradient id={id} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor={claro} />
          <stop offset="1" stopColor={oscuro} />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill={`url(#${id})`} />
      <path d="M0 640 C200 610 600 610 800 640 V800 H0Z" fill={oscuro} opacity="0.35" />
      <text x="400" y="380" textAnchor="middle" fontFamily="Darker Grotesque, sans-serif" fontWeight="900" fontSize="420" fill="#5a1424" opacity="0.06">
        ES
      </text>
      {[
        [130, 220, 20],
        [660, 160, -30],
        [600, 420, 60],
        [170, 470, -50],
        [720, 600, 10],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <g className="grano-flota" style={{ animationDelay: `${-i * 1.3}s` }}>
            <ellipse rx="22" ry="30" fill="#4a2a17" />
            <path d="M2 -27 C-7 -12 9 -6 2 0 C-5 7 9 16 2 27" stroke="#24120a" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse rx="22" ry="30" fill="#fff" opacity="0.12" transform="translate(-6 -8) scale(0.5)" />
          </g>
        </g>
      ))}
    </>
  );
}

function Carta({ p }: { p: Producto }) {
  const { idioma, t } = useIdioma();
  const mover = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const soltar = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--mx', '0');
    e.currentTarget.style.setProperty('--my', '0');
  };
  return (
    <article className="carta" data-presentacion={p.presentacion} onPointerMove={mover} onPointerLeave={soltar}>
      <div className="carta__escena">
        <Escena p={p} />
      </div>
      <div className="carta__cuerpo">
        <p className="carta__lugar">{lugares[p.id]?.[idioma] ?? t.lanzamientos.lineas[p.linea]}</p>
        <h3>{p.nombre}</h3>
        <p>{p.notas[idioma]}</p>
        <a className="carta__comprar" href={p.url}>
          {t.lanzamientos.comprar} <span className="solo-lector">{p.nombre}</span>
          <Icono nombre="flecha" />
        </a>
      </div>
    </article>
  );
}

export function Lanzamientos() {
  const { t } = useIdioma();
  const caja = useRef<HTMLElement>(null);
  const pista = useRef<HTMLUListElement>(null);
  const [linea, setLinea] = useState<Linea | 'todos'>('todos');
  const [pausa, setPausa] = useState(false);
  const [encima, setEncima] = useState(false);
  const [visible, setVisible] = useState(false);
  const [vuelta, setVuelta] = useState(0); // reinicia el anillo de tiempo
  const [avance, setAvance] = useState(0);
  const lista = filtrarCafes(linea);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPausa(true);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.25 });
    io.observe(caja.current!);
    return () => io.disconnect();
  }, []);

  const paso = () => {
    const ul = pista.current;
    const carta = ul?.firstElementChild as HTMLElement | null;
    if (!ul || !carta) return 0;
    return carta.offsetWidth + parseFloat(getComputedStyle(ul).columnGap || '0');
  };
  const mover = (dir: 1 | -1) => {
    const ul = pista.current;
    if (!ul) return;
    const maximo = ul.scrollWidth - ul.clientWidth;
    const destino = dir === 1 ? siguiente(ul.scrollLeft, paso(), maximo) : ul.scrollLeft <= 4 ? maximo : ul.scrollLeft - paso();
    ul.scrollTo?.({ left: destino, behavior: 'smooth' });
    setVuelta((v) => v + 1);
  };
  const alDesplazar = () => {
    const ul = pista.current;
    if (!ul) return;
    const maximo = ul.scrollWidth - ul.clientWidth;
    setAvance(maximo > 0 ? ul.scrollLeft / maximo : 0);
  };

  const detenido = pausa || encima || !visible;

  return (
    <section
      ref={caja}
      id="lanzamientos"
      className="vitrina"
      aria-roledescription="carrusel"
      aria-labelledby="vitrina-titulo"
      data-detenido={detenido}
      data-visible={visible}
      style={{ '--intervalo': `${INTERVALO}s` } as CSSProperties}
    >
      <div className="vitrina__cabeza">
        <div>
          <h2 id="vitrina-titulo">{t.lanzamientos.titulo}</h2>
          <p>{t.lanzamientos.texto}</p>
        </div>
        <div className="vitrina__controles">
          <button type="button" className="vitrina__boton" onClick={() => mover(-1)} aria-label={t.lanzamientos.anteriores}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="vitrina__boton vitrina__pausa"
            onClick={() => setPausa(!pausa)}
            aria-label={pausa ? t.lanzamientos.reanudar : t.lanzamientos.pausar}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {pausa ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
            </svg>
            <span className="vitrina__tiempo" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle key={vuelta} cx="22" cy="22" r="20" onAnimationEnd={() => mover(1)} />
              </svg>
            </span>
          </button>
          <button type="button" className="vitrina__boton" onClick={() => mover(1)} aria-label={t.lanzamientos.siguientes}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="filtro" role="group" aria-label={t.lanzamientos.filtrar}>
        {lineas.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={linea === l}
            onClick={() => {
              setLinea(l);
              if (pista.current) pista.current.scrollLeft = 0;
              setAvance(0);
              setVuelta((v) => v + 1);
            }}
          >
            {t.lanzamientos.lineas[l]}
            <span>{filtrarCafes(l).length}</span>
          </button>
        ))}
      </div>

      <ul
        ref={pista}
        className="vitrina__pista"
        aria-live={detenido ? 'polite' : 'off'}
        onScroll={alDesplazar}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(true)}
        onPointerLeave={() => setEncima(false)}
        onTouchStart={() => setVuelta((v) => v + 1)}
        onFocus={() => setEncima(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setEncima(false);
        }}
      >
        {lista.map((p, i) => (
          <li key={`${linea}-${p.id}`} style={{ '--i': Math.min(i, 6) } as CSSProperties}>
            <Carta p={p} />
          </li>
        ))}
      </ul>
      <div className="vitrina__avance" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.max(0.06, avance)})` }} />
      </div>
    </section>
  );
}
