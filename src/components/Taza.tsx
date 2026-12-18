import { useEffect, useRef, useState } from 'react';
import { dibujarCapuchino } from './capuchino';
import { Espuma } from './espuma';

// Capuchino visto desde arriba. Al pasar el cursor (o el dedo) aparece un palito de madera que revuelve
// el café de verdad: la espuma del corazón se estira, gira en remolinos y se mezcla con la crema.
// Al salir de pantalla el capuchino vuelve a estar recién servido.

// resolución del líquido: algo menor en pantallas táctiles, que suelen tener menos procesador
const N = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches ? 280 : 360;

export function Taza({ etiqueta }: { etiqueta: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const palito = useRef<HTMLDivElement>(null);
  const [usado, setUsado] = useState(false);

  useEffect(() => {
    const canvas = lienzo.current!;
    const raiz = caja.current!;
    const vara = palito.current!;
    // sin canvas (navegador muy viejo o entorno de pruebas): queda la taza sin café interactivo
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
    let encima = false;
    let ultimo: { x: number; y: number } | null = null;
    let giro = 0;

    const bucle = () => {
      raf = 0;
      const sigue = espuma.paso();
      pintar();
      if (sigue || encima) raf = requestAnimationFrame(bucle);
    };
    const arrancar = () => {
      if (!raf) raf = requestAnimationFrame(bucle);
    };

    const mover = (e: PointerEvent) => {
      const rc = canvas.getBoundingClientRect();
      const rb = raiz.getBoundingClientRect();
      const escala = N / rc.width;
      const x = (e.clientX - rc.left) * escala;
      const y = (e.clientY - rc.top) * escala;

      // el palito se inclina un poco hacia donde lo llevas, como en la mano
      const dx = ultimo ? x - ultimo.x : 0;
      giro += (Math.max(-16, Math.min(16, dx * 1.4)) - giro) * 0.18;
      vara.style.transform = `translate3d(${e.clientX - rb.left}px, ${e.clientY - rb.top}px, 0) rotate(${30 + giro}deg)`;

      const dentro = Math.hypot(x - N / 2, y - N / 2) < (N / 2) * 0.96;
      vara.dataset.hundido = String(dentro);
      if (dentro && ultimo) {
        const ddx = x - ultimo.x;
        const ddy = y - ultimo.y;
        const largo = Math.hypot(ddx, ddy);
        if (largo > 0.2) {
          const f = Math.min(1, 26 / largo); // un tirón brusco no rompe la simulación
          const pasos = Math.ceil(largo / 3);
          for (let i = 1; i <= pasos; i++) espuma.empujar(ultimo.x + (ddx * i) / pasos, ultimo.y + (ddy * i) / pasos, ddx * f, ddy * f, 7);
          setUsado(true);
          arrancar();
        }
      }
      ultimo = { x, y };
    };
    const entrar = (e: PointerEvent) => {
      encima = true;
      ultimo = null;
      raiz.dataset.revolviendo = 'true';
      mover(e);
    };
    const salir = () => {
      encima = false;
      ultimo = null;
      raiz.dataset.revolviendo = 'false';
    };
    const soltar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') salir();
    };

    raiz.addEventListener('pointerenter', entrar);
    raiz.addEventListener('pointerdown', entrar);
    raiz.addEventListener('pointermove', mover);
    raiz.addEventListener('pointerleave', salir);
    raiz.addEventListener('pointerup', soltar);
    raiz.addEventListener('pointercancel', salir);

    // fuera de pantalla: capuchino recién servido para la próxima vez
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([e]) => {
            if (!e?.isIntersecting && espuma.removida) {
              cancelAnimationFrame(raf);
              raf = 0;
              espuma.reiniciar();
              pintar();
              setUsado(false);
            }
          })
        : null;
    io?.observe(raiz);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      raiz.removeEventListener('pointerenter', entrar);
      raiz.removeEventListener('pointerdown', entrar);
      raiz.removeEventListener('pointermove', mover);
      raiz.removeEventListener('pointerleave', salir);
      raiz.removeEventListener('pointerup', soltar);
      raiz.removeEventListener('pointercancel', salir);
    };
  }, []);

  return (
    <div className="taza" ref={caja} data-revolviendo="false" data-usado={usado}>
      <svg viewBox="0 0 600 600" className="taza__svg" aria-hidden="true">
        <defs>
          <radialGradient id="plato" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e4d9dc" />
          </radialGradient>
          <radialGradient id="paredTaza" cx="50%" cy="50%" r="50%">
            <stop offset="0.78" stopColor="#f6f1f2" />
            <stop offset="0.93" stopColor="#ddd2d5" />
            <stop offset="1" stopColor="#f3edef" />
          </radialGradient>
        </defs>
        <ellipse cx="318" cy="324" rx="282" ry="276" fill="#000" opacity="0.28" />
        <circle cx="300" cy="300" r="270" fill="url(#plato)" />
        <circle cx="300" cy="300" r="215" fill="none" stroke="#d9ced1" strokeWidth="2" />
        <rect x="455" y="282" width="110" height="40" rx="20" fill="url(#plato)" stroke="#d9ced1" strokeWidth="2" transform="rotate(28 300 300)" />
        <circle cx="300" cy="300" r="188" fill="url(#paredTaza)" stroke="#d9ced1" strokeWidth="2" />
        <circle cx="300" cy="300" r="156" fill="#8a5a3a" opacity="0.55" />
        <circle cx="300" cy="300" r="150" fill="#6e3b1e" />
      </svg>

      <canvas ref={lienzo} className="taza__cafe" width={N} height={N} role="img" aria-label={etiqueta} />

      {/* luz fija de la sala sobre el líquido: sombra de la pared y reflejo de una ventana */}
      <svg viewBox="0 0 600 600" className="taza__luz" aria-hidden="true">
        <defs>
          <radialGradient id="sombraPared" cx="50%" cy="50%" r="50%">
            <stop offset="0.84" stopColor="#1e0a04" stopOpacity="0" />
            <stop offset="0.95" stopColor="#1e0a04" stopOpacity="0.3" />
            <stop offset="1" stopColor="#1e0a04" stopOpacity="0.62" />
          </radialGradient>
          <radialGradient id="sombraLado" cx="62%" cy="66%" r="60%">
            <stop offset="0.55" stopColor="#1e0a04" stopOpacity="0" />
            <stop offset="1" stopColor="#1e0a04" stopOpacity="0.28" />
          </radialGradient>
          <filter id="difuso" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="difusoFino" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <circle cx="300" cy="300" r="150" fill="url(#sombraLado)" />
        <circle cx="300" cy="300" r="150" fill="url(#sombraPared)" />
        <g filter="url(#difuso)" opacity="0.32">
          <rect x="208" y="200" width="44" height="30" rx="6" fill="#fff" transform="rotate(-18 230 215)" />
          <rect x="258" y="186" width="44" height="30" rx="6" fill="#fff" transform="rotate(-18 280 201)" />
        </g>
        <path d="M178 238 A146 146 0 0 1 238 168" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" filter="url(#difusoFino)" />
      </svg>

      <svg viewBox="0 0 600 600" className="taza__vapor" aria-hidden="true">
        <path d="M250 330 C210 260 300 220 250 140" />
        <path d="M310 320 C350 250 270 210 320 120" />
        <path d="M360 340 C390 280 330 250 370 180" />
      </svg>

      <div ref={palito} className="taza__palito" data-hundido="false" aria-hidden="true">
        <svg viewBox="0 0 24 350">
          <defs>
            <linearGradient id="madera" x1="0" x2="1">
              <stop offset="0" stopColor="#b98a52" />
              <stop offset="0.18" stopColor="#dcbb86" />
              <stop offset="0.45" stopColor="#efd9ae" />
              <stop offset="0.75" stopColor="#e3c591" />
              <stop offset="1" stopColor="#b88a55" />
            </linearGradient>
            <linearGradient id="mojado" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a2c14" stopOpacity="0" />
              <stop offset="0.35" stopColor="#5a2c14" stopOpacity="0.55" />
              <stop offset="1" stopColor="#3e1d0c" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="sumergido" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.82" stopColor="#fff" />
              <stop offset="0.9" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.2" />
            </linearGradient>
            <mask id="bajoElCafe" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="350">
              <rect width="24" height="350" fill="url(#sumergido)" />
            </mask>
          </defs>
          <g mask="url(#bajoElCafe)">
            <rect x="1" y="2" width="22" height="346" rx="11" fill="url(#madera)" />
            <g fill="none" stroke="#a5743f" strokeWidth="0.55" opacity="0.45">
              <path d="M6 8 C7 80 5 170 6.5 250 S6 320 6 342" />
              <path d="M10 5 C11 95 9 190 10.5 265 S10 320 10 345" />
              <path d="M14.5 6 C13.5 90 15.5 175 14 255 S14.5 325 14 344" />
              <path d="M18 9 C18.5 100 17 190 18.2 260 S18 320 17.5 340" />
            </g>
            <ellipse cx="9" cy="60" rx="1.4" ry="5" fill="#a5743f" opacity="0.35" />
            <rect className="taza__palito-mojado" x="1" y="276" width="22" height="72" rx="11" fill="url(#mojado)" />
            <rect x="15" y="8" width="2.5" height="330" rx="1.2" fill="#fff" opacity="0.28" />
          </g>
        </svg>
        <span className="taza__menisco" />
      </div>

      <p className="taza__pista" aria-hidden="true">
        {etiqueta}
      </p>
    </div>
  );
}
