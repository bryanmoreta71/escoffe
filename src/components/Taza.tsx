import { useEffect, useRef, useState } from 'react';
import { dibujarCapuchino } from './capuchino';
import { Espuma } from './espuma';

// Capuchino visto desde arriba, en su plato, con una cucharita dorada al lado. Al pasar el cursor (o el
// dedo) la cuchara se levanta del plato, sigue la mano y, dentro del café, lo revuelve de verdad: el
// tulipán se estira en remolinos y se mezcla con la crema. Al soltar vuelve a su sitio, y al salir de
// pantalla el capuchino vuelve a estar recién servido.

// resolución del líquido: algo menor en pantallas táctiles, que suelen tener menos procesador
const N = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches ? 280 : 360;

// cuchara en reposo, en fracciones del ancho de la taza, y su ángulo (grados)
const REPOSO = { x: 0.85, y: 0.28, angulo: -9 };

type Estado = 'reposo' | 'alzada' | 'revolviendo';

export function Taza({ etiqueta }: { etiqueta: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const cuchara = useRef<HTMLDivElement>(null);
  const [usado, setUsado] = useState(false);

  useEffect(() => {
    const canvas = lienzo.current!;
    const raiz = caja.current!;
    const pieza = cuchara.current!;
    const colocar = (x: number, y: number, angulo: number, escala: number) => {
      pieza.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angulo}deg) scale(${escala})`;
    };
    const reposo = () => {
      const w = raiz.clientWidth;
      return { x: REPOSO.x * w, y: REPOSO.y * w };
    };
    let pos = reposo();
    let angulo = REPOSO.angulo;
    let escala = 1;
    colocar(pos.x, pos.y, angulo, escala);

    // sin canvas (navegador muy viejo o entorno de pruebas): queda la taza servida, sin revolver
    if (/jsdom/i.test(navigator.userAgent)) return;
    const dibujo = canvas.getContext('2d', { willReadFrequently: true });
    if (!dibujo) return;

    const espuma = new Espuma(N, 72);
    dibujarCapuchino(dibujo, N);
    espuma.cargar(dibujo.getImageData(0, 0, N, N).data);
    const imagen = dibujo.createImageData(N, N);
    const pintar = () => {
      espuma.pintar(imagen.data);
      dibujo.putImageData(imagen, 0, 0);
    };
    pintar();

    let raf = 0;
    let mano: { x: number; y: number } | null = null; // dónde está el cursor, en px de la taza
    let anterior: { x: number; y: number } | null = null; // la cuchara en el fotograma anterior, en px del líquido
    let estado: Estado = 'reposo';
    const fijarEstado = (e: Estado) => {
      if (e !== estado) pieza.dataset.estado = estado = e;
    };

    /** Coordenadas del líquido (0..N) a partir de px de la taza. */
    const enLiquido = (x: number, y: number) => {
      const rc = canvas.getBoundingClientRect();
      const rb = raiz.getBoundingClientRect();
      return { x: ((x + rb.left - rc.left) / rc.width) * N, y: ((y + rb.top - rc.top) / rc.height) * N };
    };

    const bucle = () => {
      raf = 0;
      // la cuchara sigue a la mano con un poco de inercia, como un objeto con peso
      const destino = mano ?? reposo();
      const l = enLiquido(destino.x, destino.y);
      const dentro = mano !== null && Math.hypot(l.x - N / 2, l.y - N / 2) < (N / 2) * 0.95;
      const dx = destino.x - pos.x;
      const dy = destino.y - pos.y;
      pos = { x: pos.x + dx * 0.3, y: pos.y + dy * 0.3 };
      const anguloDestino = mano ? -26 + Math.max(-14, Math.min(14, dx * 0.6)) : REPOSO.angulo;
      angulo += (anguloDestino - angulo) * 0.18;
      const escalaDestino = !mano ? 1 : dentro ? 1.03 : 1.12;
      escala += (escalaDestino - escala) * 0.2;
      colocar(pos.x, pos.y, angulo, escala);
      const quieta = !mano && Math.abs(dx) + Math.abs(dy) < 0.3 && Math.abs(escala - 1) < 0.002;
      fijarEstado(dentro ? 'revolviendo' : quieta ? 'reposo' : 'alzada');

      // dentro del café, la cuenca de la cuchara empuja el líquido
      const punta = enLiquido(pos.x, pos.y);
      const sumergida = dentro && Math.hypot(punta.x - N / 2, punta.y - N / 2) < (N / 2) * 0.95;
      if (sumergida && anterior) {
        const mx = punta.x - anterior.x;
        const my = punta.y - anterior.y;
        const largo = Math.hypot(mx, my);
        if (largo > 0.15) {
          const f = Math.min(1, 26 / largo);
          const pasos = Math.ceil(largo / 3);
          for (let i = 1; i <= pasos; i++) espuma.empujar(anterior.x + (mx * i) / pasos, anterior.y + (my * i) / pasos, mx * f, my * f, 10);
          setUsado(true);
        }
      }
      anterior = sumergida ? punta : null;

      const sigue = espuma.paso();
      if (sigue || sumergida) pintar();
      if (sigue || mano !== null || !quieta) raf = requestAnimationFrame(bucle);
    };
    const arrancar = () => {
      if (!raf) raf = requestAnimationFrame(bucle);
    };

    const mover = (e: PointerEvent) => {
      const rb = raiz.getBoundingClientRect();
      mano = { x: e.clientX - rb.left, y: e.clientY - rb.top };
      arrancar();
    };
    const soltar = () => {
      mano = null;
      anterior = null;
      arrancar();
    };
    const levantar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') soltar();
    };

    raiz.addEventListener('pointerenter', mover);
    raiz.addEventListener('pointerdown', mover);
    raiz.addEventListener('pointermove', mover);
    raiz.addEventListener('pointerleave', soltar);
    raiz.addEventListener('pointerup', levantar);
    raiz.addEventListener('pointercancel', soltar);

    const alCambiarTamano = () => {
      if (!mano) {
        pos = reposo();
        colocar(pos.x, pos.y, angulo, escala);
      }
    };
    window.addEventListener('resize', alCambiarTamano);

    // fuera de pantalla: capuchino recién servido y la cuchara en su sitio
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([e]) => {
            if (!e?.isIntersecting && espuma.removida) {
              cancelAnimationFrame(raf);
              raf = 0;
              mano = anterior = null;
              espuma.reiniciar();
              pintar();
              pos = reposo();
              angulo = REPOSO.angulo;
              escala = 1;
              colocar(pos.x, pos.y, angulo, escala);
              fijarEstado('reposo');
              setUsado(false);
            }
          })
        : null;
    io?.observe(raiz);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener('resize', alCambiarTamano);
      raiz.removeEventListener('pointerenter', mover);
      raiz.removeEventListener('pointerdown', mover);
      raiz.removeEventListener('pointermove', mover);
      raiz.removeEventListener('pointerleave', soltar);
      raiz.removeEventListener('pointerup', levantar);
      raiz.removeEventListener('pointercancel', soltar);
    };
  }, []);

  return (
    <div className="taza" ref={caja} data-usado={usado}>
      <svg viewBox="0 0 600 600" className="taza__svg" aria-hidden="true">
        <defs>
          <filter id="t-b2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <filter id="t-b8" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="t-b18" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <radialGradient id="t-plato" cx="58%" cy="36%" r="72%">
            <stop offset="0" stopColor="#fdfcfa" />
            <stop offset="0.65" stopColor="#efebe6" />
            <stop offset="1" stopColor="#d8d1c8" />
          </radialGradient>
          <radialGradient id="t-pozo" cx="50%" cy="50%" r="50%">
            <stop offset="0.6" stopColor="#e9e4de" />
            <stop offset="0.92" stopColor="#e1dbd3" />
            <stop offset="1" stopColor="#f8f6f2" />
          </radialGradient>
          <linearGradient id="t-labio" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f2eee9" />
            <stop offset="1" stopColor="#d6cfc6" />
          </linearGradient>
          <radialGradient id="t-pared" cx="50%" cy="52%" r="50%">
            <stop offset="0.89" stopColor="#bdb2a6" />
            <stop offset="0.95" stopColor="#e2dbd2" />
            <stop offset="1" stopColor="#f7f4f0" />
          </radialGradient>
          <linearGradient id="t-paredLuz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="t-asa" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d3cbc1" />
            <stop offset="0.35" stopColor="#fbfaf8" />
            <stop offset="0.7" stopColor="#ece7e1" />
            <stop offset="1" stopColor="#bfb6ab" />
          </linearGradient>
        </defs>

        {/* sombra del plato sobre la mesa (la luz entra por arriba a la derecha) */}
        <ellipse cx="282" cy="322" rx="276" ry="272" fill="#1a0508" opacity="0.5" filter="url(#t-b18)" />
        {/* plato: canto, cara superior, pozo y su relieve */}
        <circle cx="298" cy="306" r="270" fill="#c9c1b7" />
        <circle cx="300" cy="300" r="268" fill="url(#t-plato)" />
        <circle cx="300" cy="300" r="266" fill="none" stroke="#fff" strokeWidth="2" opacity="0.7" />
        <circle cx="300" cy="300" r="214" fill="url(#t-pozo)" />
        <circle cx="301" cy="299" r="214" fill="none" stroke="#fff" strokeWidth="3" opacity="0.8" filter="url(#t-b2)" />
        <circle cx="298" cy="303" r="212" fill="none" stroke="#cbc3b9" strokeWidth="2" opacity="0.6" filter="url(#t-b2)" />
        <path d="M410 70 A266 266 0 0 1 560 230" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.9" filter="url(#t-b2)" />

        {/* sombra de la taza sobre el plato */}
        <ellipse cx="272" cy="328" rx="190" ry="186" fill="#3b2a1e" opacity="0.5" filter="url(#t-b18)" />
        <ellipse cx="288" cy="313" rx="182" ry="180" fill="#3b2a1e" opacity="0.28" filter="url(#t-b8)" />

        {/* asa, a la izquierda */}
        <g transform="rotate(158 300 300)">
          <path
            d="M478 280 h48 a28 28 0 0 1 0 56 h-48 z M496 296 v24 h28 a12 12 0 0 0 0 -24 z"
            fill="#2c1d14"
            fillRule="evenodd"
            opacity="0.35"
            filter="url(#t-b8)"
            transform="translate(14 -18)"
          />
          <path d="M478 280 h48 a28 28 0 0 1 0 56 h-48 z M496 296 v24 h28 a12 12 0 0 0 0 -24 z" fill="url(#t-asa)" fillRule="evenodd" />
          <path d="M486 284 h40 a24 24 0 0 1 20 10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" filter="url(#t-b2)" />
        </g>

        {/* cuerpo de la taza que asoma por la perspectiva, labio y pared interior */}
        <circle cx="296" cy="307" r="182" fill="#cfc6bb" />
        <circle cx="300" cy="300" r="180" fill="url(#t-labio)" />
        <path d="M154 198 A178 178 0 0 1 389 146" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.95" filter="url(#t-b2)" />
        <circle cx="300" cy="302" r="167" fill="url(#t-pared)" />
        <circle cx="300" cy="302" r="167" fill="url(#t-paredLuz)" />
        <circle cx="300" cy="302" r="168" fill="none" stroke="#e8e2da" strokeWidth="2" />
        {/* línea de café en la porcelana y base del líquido */}
        <circle cx="300" cy="306" r="154" fill="#9a6a45" opacity="0.6" />
        <circle cx="300" cy="306" r="150" fill="#a8703f" />
      </svg>

      <canvas ref={lienzo} className="taza__cafe" width={N} height={N} role="img" aria-label={etiqueta} />

      {/* luz de la sala sobre el líquido: sombra de la pared y reflejo de una ventana */}
      <svg viewBox="0 0 600 600" className="taza__luz" aria-hidden="true">
        <defs>
          <radialGradient id="t-sombraPared" cx="50%" cy="50%" r="50%">
            <stop offset="0.86" stopColor="#1e0a04" stopOpacity="0" />
            <stop offset="0.96" stopColor="#1e0a04" stopOpacity="0.28" />
            <stop offset="1" stopColor="#1e0a04" stopOpacity="0.55" />
          </radialGradient>
          <radialGradient id="t-sombraLado" cx="36%" cy="62%" r="62%">
            <stop offset="0.6" stopColor="#1e0a04" stopOpacity="0" />
            <stop offset="1" stopColor="#1e0a04" stopOpacity="0.3" />
          </radialGradient>
          <filter id="t-difuso" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <circle cx="300" cy="306" r="150" fill="url(#t-sombraLado)" />
        <circle cx="300" cy="306" r="150" fill="url(#t-sombraPared)" />
        <g filter="url(#t-difuso)" opacity="0.22">
          <rect x="330" y="196" width="40" height="28" rx="6" fill="#fff" transform="rotate(16 350 210)" />
          <rect x="376" y="212" width="40" height="28" rx="6" fill="#fff" transform="rotate(16 396 226)" />
        </g>
      </svg>

      <svg viewBox="0 0 600 600" className="taza__vapor" aria-hidden="true">
        <path d="M250 330 C210 260 300 220 250 140" />
        <path d="M310 320 C350 250 270 210 320 120" />
        <path d="M360 340 C390 280 330 250 370 180" />
      </svg>

      <div ref={cuchara} className="taza__cuchara" data-estado="reposo" aria-hidden="true">
        <svg viewBox="0 0 70 360">
          <defs>
            <linearGradient id="t-oro" x1="0" x2="1">
              <stop offset="0" stopColor="#5e4113" />
              <stop offset="0.2" stopColor="#a87d2c" />
              <stop offset="0.42" stopColor="#f6dd94" />
              <stop offset="0.56" stopColor="#ddb45a" />
              <stop offset="0.82" stopColor="#94692a" />
              <stop offset="1" stopColor="#4f3610" />
            </linearGradient>
            <radialGradient id="t-cuenca" cx="56%" cy="40%" r="62%" fx="62%" fy="30%">
              <stop offset="0" stopColor="#fff4c8" />
              <stop offset="0.18" stopColor="#e9c876" />
              <stop offset="0.5" stopColor="#a67a2c" />
              <stop offset="0.8" stopColor="#5f4214" />
              <stop offset="0.93" stopColor="#8c6524" />
              <stop offset="1" stopColor="#e3bf68" />
            </radialGradient>
            <radialGradient id="t-mojada" cx="50%" cy="50%" r="50%">
              <stop offset="0.55" stopColor="#8a5630" stopOpacity="0.9" />
              <stop offset="1" stopColor="#8a5630" stopOpacity="0.55" />
            </radialGradient>
          </defs>
          <path d="M31 90 C30.4 130 29 200 27.6 270 C27 305 26.4 328 27.4 340 C28.4 354 41.6 354 42.6 340 C43.6 328 43 305 42.4 270 C41 200 39.6 130 39 90 Z" fill="url(#t-oro)" />
          <path d="M34.4 98 C34.2 170 32.8 260 32.6 342" fill="none" stroke="#fff6d2" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          <ellipse cx="35" cy="50" rx="27" ry="44" fill="url(#t-cuenca)" />
          <ellipse cx="35" cy="50" rx="27" ry="44" fill="none" stroke="#5a3e12" strokeWidth="1" opacity="0.6" />
          <ellipse cx="44" cy="34" rx="5" ry="13" fill="#fff" opacity="0.75" transform="rotate(18 44 34)" />
          <ellipse cx="22" cy="70" rx="3" ry="10" fill="#fff1c2" opacity="0.35" transform="rotate(-12 22 70)" />
          <ellipse className="taza__cuchara-cafe" cx="35" cy="50" rx="27" ry="44" fill="url(#t-mojada)" />
        </svg>
      </div>

      <p className="taza__pista" aria-hidden="true">
        {etiqueta}
      </p>
    </div>
  );
}
