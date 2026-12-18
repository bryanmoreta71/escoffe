import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cafes, contacto } from '../data/contenido';
import { paisajes } from './Paisajes';

// Vitrina de los cafés de región: cada uno con su paisaje animado. Avanza sola cuando
// termina la barra de la región activa; se detiene con el puntero encima, con el foco
// dentro, fuera de pantalla, con el botón de pausa o con movimiento reducido.

export const regiones = cafes.filter((c) => c.linea === 'region');
const DURACION = 7; // segundos por región

/** Índice siguiente o anterior, dando la vuelta. */
export function rotar(i: number, paso: number, total = regiones.length): number {
  return (i + paso + total) % total;
}

export function Regiones({ img }: { img: (nombre: string) => string }) {
  const caja = useRef<HTMLElement>(null);
  const [actual, setActual] = useState(0);
  const [dir, setDir] = useState(1);
  const [pausa, setPausa] = useState(false);
  const [encima, setEncima] = useState(false);
  const [visible, setVisible] = useState(false);
  const inicioX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPausa(true);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.35 });
    io.observe(caja.current!);
    return () => io.disconnect();
  }, []);

  const pista = useRef<HTMLOListElement>(null);
  useEffect(() => {
    // Lleva la región activa a la vista dentro del menú, sin mover la página.
    const b = pista.current?.children[actual] as HTMLElement | undefined;
    if (b && pista.current) pista.current.scrollLeft = b.offsetLeft - pista.current.clientWidth / 2 + b.clientWidth / 2;
  }, [actual]);

  const ir = (i: number, d = i >= actual ? 1 : -1) => {
    setDir(d);
    setActual(i);
  };
  const detenido = pausa || encima || !visible;

  return (
    <section
      ref={caja}
      className="vitrina"
      aria-roledescription="carrusel"
      aria-label="Cafés de región"
      data-detenido={detenido}
      style={{ '--dir': dir, '--duracion': `${DURACION}s` } as CSSProperties}
      onMouseEnter={() => setEncima(true)}
      onMouseLeave={() => setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setEncima(false);
      }}
      onPointerDown={(e) => {
        inicioX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        const dx = inicioX.current === null ? 0 : e.clientX - inicioX.current;
        inicioX.current = null;
        if (Math.abs(dx) > 60) ir(rotar(actual, dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      }}
    >
      <div className="vitrina__escenas" aria-live={detenido ? 'polite' : 'off'}>
        {regiones.map((c, i) => {
          const Paisaje = paisajes[c.id];
          const activa = i === actual;
          return (
            <article
              key={c.id}
              className="region"
              data-activa={activa}
              aria-roledescription="diapositiva"
              aria-label={`${c.nombre}, ${i + 1} de ${regiones.length}`}
              aria-hidden={!activa}
              inert={!activa}
            >
              <svg className="region__paisaje" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                {Paisaje && <Paisaje />}
              </svg>
              <div className="region__texto">
                <p className="region__lugar">{c.lugar}</p>
                <h3>{c.nombre}</h3>
                <p>{c.nota}</p>
                <a className="boton boton--claro" href={contacto.tiendaCafe}>
                  Comprar café {c.nombre}
                </a>
              </div>
              <figure className="region__bolsa">
                <img src={img(`bolsa-${c.id}`)} alt={`Empaque de café EScoffee ${c.nombre}`} width="258" height="258" loading="lazy" />
              </figure>
            </article>
          );
        })}
      </div>

      <div className="vitrina__nav">
        <button
          type="button"
          className="vitrina__pausa"
          onClick={() => setPausa(!pausa)}
          aria-label={pausa ? 'Reanudar el paso automático' : 'Pausar el paso automático'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {pausa ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
          </svg>
        </button>
        <ol ref={pista}>
          {regiones.map((c, i) => (
            <li key={c.id}>
              <button type="button" aria-current={i === actual ? 'true' : undefined} onClick={() => ir(i)}>
                {c.nombre}
                <span className="vitrina__progreso" aria-hidden="true">
                  {i === actual && <i key={actual} onAnimationEnd={() => ir(rotar(actual, 1), 1)} />}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
