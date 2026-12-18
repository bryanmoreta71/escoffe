import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { cafes, contacto } from "../data/contenido";
import { paisajes } from "./Paisajes";

// Cafés de región en una fila de cartas que avanza sola, una carta cada INTERVALO.
// Se detiene con el botón de pausa, con el puntero o el foco sobre las cartas, fuera
// de pantalla y con movimiento reducido. El desplazamiento es el nativo (dedo, rueda, teclado).

export const regiones = cafes.filter((c) => c.linea === "region");
const INTERVALO = 3.6; // segundos

/** Siguiente posición de la fila: una carta más, o vuelta al principio al llegar al final. */
export function siguiente(
  izquierda: number,
  paso: number,
  maximo: number,
): number {
  return izquierda >= maximo - 4 ? 0 : Math.min(maximo, izquierda + paso);
}

function Carta({
  id,
  nombre,
  nota,
  lugar,
  img,
}: {
  id: string;
  nombre: string;
  nota: string;
  lugar?: string;
  img: (n: string) => string;
}) {
  const Paisaje = paisajes[id];
  const mover = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    e.currentTarget.style.setProperty(
      "--my",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };
  const soltar = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  };
  return (
    <article className="carta" onPointerMove={mover} onPointerLeave={soltar}>
      <div className="carta__escena">
        <svg
          viewBox="0 0 800 800"
          role="img"
          aria-label={`Empaque de café EScoffee ${nombre} sobre una ilustración: ${lugar ?? nombre}`}
        >
          {Paisaje && <Paisaje />}
          <defs>
            <radialGradient id={`sombra-${id}`}>
              <stop offset="0" stopColor="#000" stopOpacity="0.45" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse
            cx="400"
            cy="746"
            rx="190"
            ry="26"
            fill={`url(#sombra-${id})`}
          />
          <g className="carta__bolsa">
            <image
              href={img(`bolsa-${id}-sola`)}
              x="235"
              y="440"
              width="330"
              height="306"
              preserveAspectRatio="xMidYMax meet"
            />
          </g>
        </svg>
      </div>
      <div className="carta__cuerpo">
        <p className="carta__lugar">{lugar}</p>
        <h4>{nombre}</h4>
        <p>{nota}</p>
        <a className="carta__comprar" href={contacto.tiendaCafe}>
          Comprar <span className="solo-lector">café {nombre}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </article>
  );
}

export function Regiones({ img }: { img: (nombre: string) => string }) {
  const caja = useRef<HTMLElement>(null);
  const pista = useRef<HTMLUListElement>(null);
  const [pausa, setPausa] = useState(false);
  const [encima, setEncima] = useState(false);
  const [visible, setVisible] = useState(false);
  const [vuelta, setVuelta] = useState(0); // reinicia la barra de tiempo
  const [primera, setPrimera] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      setPausa(true);
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(!!e?.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(caja.current!);
    return () => io.disconnect();
  }, []);

  const paso = () => {
    const ul = pista.current;
    const carta = ul?.firstElementChild as HTMLElement | null;
    if (!ul || !carta) return 0;
    return (
      carta.offsetWidth + parseFloat(getComputedStyle(ul).columnGap || "0")
    );
  };
  const mover = (dir: 1 | -1) => {
    const ul = pista.current;
    if (!ul) return;
    const maximo = ul.scrollWidth - ul.clientWidth;
    const destino =
      dir === 1
        ? siguiente(ul.scrollLeft, paso(), maximo)
        : ul.scrollLeft <= 4
          ? maximo
          : ul.scrollLeft - paso();
    ul.scrollTo?.({ left: destino, behavior: "smooth" });
    setVuelta((v) => v + 1);
  };
  const alDesplazar = () => {
    const ul = pista.current;
    const p = paso();
    if (ul && p) setPrimera(Math.round(ul.scrollLeft / p));
  };

  const detenido = pausa || encima || !visible;

  return (
    <section
      ref={caja}
      className="vitrina"
      aria-roledescription="carrusel"
      aria-labelledby="vitrina-titulo"
      data-detenido={detenido}
      data-visible={visible}
      style={{ "--intervalo": `${INTERVALO}s` } as CSSProperties}
    >
      <div className="vitrina__cabeza">
        <h3 id="vitrina-titulo">Ocho regiones, ocho cafés</h3>
        <div className="vitrina__controles">
          <button
            type="button"
            className="vitrina__boton"
            onClick={() => mover(-1)}
            aria-label="Cafés anteriores"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="vitrina__boton vitrina__pausa"
            onClick={() => setPausa(!pausa)}
            aria-label={
              pausa
                ? "Reanudar el paso automático"
                : "Pausar el paso automático"
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {pausa ? (
                <path d="M8 5v14l11-7z" />
              ) : (
                <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
              )}
            </svg>
            <span className="vitrina__tiempo" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle
                  key={vuelta}
                  cx="22"
                  cy="22"
                  r="20"
                  onAnimationEnd={() => mover(1)}
                />
              </svg>
            </span>
          </button>
          <button
            type="button"
            className="vitrina__boton"
            onClick={() => mover(1)}
            aria-label="Más cafés"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <ul
        ref={pista}
        className="vitrina__pista"
        onScroll={alDesplazar}
        onPointerEnter={(e) => e.pointerType === "mouse" && setEncima(true)}
        onPointerLeave={() => setEncima(false)}
        onTouchStart={() => setVuelta((v) => v + 1)}
        onFocus={() => setEncima(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setEncima(false);
        }}
      >
        {regiones.map((c, i) => (
          <li key={c.id} style={{ "--i": i } as CSSProperties}>
            <Carta {...c} img={img} />
          </li>
        ))}
      </ul>
      <ol className="vitrina__puntos" aria-hidden="true">
        {regiones.map((c, i) => (
          <li key={c.id} data-activo={i === primera} />
        ))}
      </ol>
    </section>
  );
}
