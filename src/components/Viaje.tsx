import { useEffect, useRef, useState } from 'react';
import { useIdioma } from '../i18n';

/** Punto del scroll (0 a 1) en que empieza cada etapa. */
export const inicios = [0, 0.2, 0.4, 0.56, 0.74] as const;

// El viaje del grano: una escena fija que avanza con el scroll (p de 0 a 1).

/** 0 antes de `a`, 1 después de `b`, lineal entre ambos. */
export function tramo(p: number, a: number, b: number): number {
  return Math.min(1, Math.max(0, (p - a) / (b - a)));
}

/** Mezcla dos colores #rrggbb. */
export function mezclar(a: string, b: string, t: number): string {
  const ca = parseInt(a.slice(1), 16);
  const cb = parseInt(b.slice(1), 16);
  const canal = (s: number) => Math.round(((ca >> s) & 255) * (1 - t) + ((cb >> s) & 255) * t);
  return `#${((canal(16) << 16) | (canal(8) << 8) | canal(0)).toString(16).padStart(6, '0')}`;
}

/** Color del grano: verde fresco, dorado seco y tostado oscuro. */
export function colorGrano(p: number): string {
  if (p < 0.4) return '#a7b57c';
  if (p < 0.56) return mezclar('#a7b57c', '#d6c48e', tramo(p, 0.4, 0.56));
  if (p < 0.64) return mezclar('#d6c48e', '#a5622f', tramo(p, 0.56, 0.64));
  return mezclar('#a5622f', '#3f2215', tramo(p, 0.64, 0.74));
}

export function etapaActual(p: number): number {
  let i = 0;
  inicios.forEach((desde, n) => {
    if (p >= desde) i = n;
  });
  return i;
}

function Grano({ x, color, lado }: { x: number; color: string; lado: 1 | -1 }) {
  return (
    <g transform={`translate(${x} 0) scale(${lado} 1)`}>
      <ellipse rx="30" ry="42" fill={color} />
      <ellipse rx="30" ry="42" fill="url(#brilloGrano)" />
      <path d="M2 -38 C-9 -18 11 -8 2 0 C-7 10 11 22 2 38" fill="none" stroke={mezclar(color, '#1b0d07', 0.55)} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

export function Viaje() {
  const { t } = useIdioma();
  const etapas = t.viaje.etapas;
  const caja = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [quieto, setQuieto] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setQuieto(true);
      return;
    }
    let pendiente = false;
    const medir = () => {
      pendiente = false;
      const r = caja.current!.getBoundingClientRect();
      setP(tramo(-r.top, 0, r.height - window.innerHeight));
    };
    const alMover = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(medir);
      }
    };
    medir();
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover);
    return () => {
      window.removeEventListener('scroll', alMover);
      window.removeEventListener('resize', alMover);
    };
  }, []);

  if (quieto) {
    return (
      <section id="proceso" className="viaje viaje--quieto" aria-labelledby="viaje-titulo">
        <h2 id="viaje-titulo">{t.viaje.titulo}</h2>
        <ol className="viaje__lista">
          {etapas.map((e) => (
            <li key={e.titulo}>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  const actual = etapaActual(p);
  const rama = tramo(p, 0.06, 0.24);
  const abre = tramo(p, 0.16, 0.34);
  const sol = Math.sin(Math.PI * tramo(p, 0.38, 0.6));
  const humo = Math.sin(Math.PI * tramo(p, 0.56, 0.76));
  const cae = tramo(p, 0.72, 0.84);
  const taza = tramo(p, 0.66, 0.76);
  const llena = tramo(p, 0.83, 0.95);
  const vapor = tramo(p, 0.9, 1);
  const grano = colorGrano(p);
  const nivel = 356 - llena * 82;

  return (
    <section id="proceso" ref={caja} className="viaje" aria-labelledby="viaje-titulo">
      <div className="viaje__fijo">
        <div className="viaje__texto">
          <h2 id="viaje-titulo">{t.viaje.titulo}</h2>
          <ol className="viaje__etapas">
            {etapas.map((e, i) => (
              <li key={e.titulo} data-activa={i === actual} aria-current={i === actual ? 'step' : undefined}>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
          <div className="viaje__barra" aria-hidden="true">
            <span style={{ transform: `scaleX(${p})` }} />
          </div>
        </div>

        <svg className="viaje__escena" viewBox="0 0 400 400" role="img" aria-label={`${t.viaje.ilustracion}: ${etapas[actual]!.titulo}`}>
          <defs>
            <radialGradient id="pielCereza" cx="35%" cy="30%" r="75%">
              <stop offset="0" stopColor="#e0465c" />
              <stop offset="0.55" stopColor="#a5132f" />
              <stop offset="1" stopColor="#5a0d1c" />
            </radialGradient>
            <radialGradient id="brilloGrano" cx="30%" cy="25%" r="70%">
              <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.25" />
            </radialGradient>
            <linearGradient id="loza" x1="0" x2="1">
              <stop offset="0" stopColor="#e9e2e4" />
              <stop offset="0.45" stopColor="#ffffff" />
              <stop offset="1" stopColor="#d8cfd2" />
            </linearGradient>
            <radialGradient id="brasa">
              <stop offset="0" stopColor="#f08a3c" stopOpacity="0.55" />
              <stop offset="0.6" stopColor="#c8452a" stopOpacity="0.18" />
              <stop offset="1" stopColor="#c8452a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="crema" cx="40%" cy="40%">
              <stop offset="0" stopColor="#e3b483" />
              <stop offset="1" stopColor="#8a4f26" stopOpacity="0" />
            </radialGradient>
            <clipPath id="dentroTaza">
              <path d="M112 262 L288 262 C288 330 252 356 200 356 C148 356 112 330 112 262 Z" />
            </clipPath>
          </defs>

          {/* Sol del secado */}
          <g opacity={sol} transform={`translate(200 175) rotate(${p * 240})`}>
            <circle r="96" fill="#f5c76a" opacity="0.35" />
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x="-3" y="-150" width="6" height="30" rx="3" fill="#e9a944" opacity="0.6" transform={`rotate(${i * 30})`} />
            ))}
          </g>

          {/* Rama con hojas */}
          <g transform={`translate(0 ${-rama * 260})`} opacity={1 - rama}>
            <path d="M-10 40 C80 70 150 60 200 110" fill="none" stroke="#5b3a22" strokeWidth="7" strokeLinecap="round" />
            <path d="M80 62 C60 10 110 -6 130 30 C130 60 100 70 80 62 Z" fill="#3f6b3e" />
            <path d="M150 74 C180 30 230 40 225 70 C210 95 170 92 150 74 Z" fill="#4d7d48" />
            <path d="M40 54 C20 90 50 120 75 100 C85 80 70 60 40 54 Z" fill="#35603a" />
            <path d="M200 110 L200 120" stroke="#5b3a22" strokeWidth="4" />
          </g>

          {/* Brasa del tueste */}
          <g opacity={humo} transform="translate(200 175)">
            <circle r="110" fill="url(#brasa)" className="viaje__brasa" />
          </g>

          {/* Granos */}
          <g
            opacity={tramo(p, 0.16, 0.24) * (1 - tramo(p, 0.82, 0.86))}
            transform={`translate(200 ${175 + cae * 150}) scale(${(0.86 + abre * 0.14 + tramo(p, 0.56, 0.74) * 0.08) * (1 - cae * 0.6)})`}
          >
            <g transform={`rotate(${-cae * 70 + humo * Math.sin(p * 120) * 14})`}>
              <Grano x={-31} color={grano} lado={-1} />
            </g>
            <g transform={`rotate(${cae * 70 - humo * Math.sin(p * 120 + 1) * 14})`}>
              <Grano x={31} color={grano} lado={1} />
            </g>
          </g>

          {/* Humo del tueste */}
          <g className="viaje__humo" opacity={humo * 0.8}>
            <path d="M170 120 C150 95 185 80 165 50" />
            <path d="M200 112 C220 85 185 70 205 38" />
            <path d="M230 120 C250 95 215 80 235 52" />
          </g>

          {/* Cereza que se abre en dos */}
          <g opacity={1 - tramo(p, 0.28, 0.4)} transform="translate(200 175)">
            <g transform={`translate(${-abre * 95} ${abre * 70}) rotate(${-abre * 55})`}>
              <path d="M0 -62 A62 62 0 0 0 0 62 Z" fill="url(#pielCereza)" />
              <ellipse cx="-22" cy="-26" rx="13" ry="8" fill="#fff" opacity="0.45" transform="rotate(-35 -22 -26)" />
            </g>
            <g transform={`translate(${abre * 95} ${abre * 70}) rotate(${abre * 55})`}>
              <path d="M0 -62 A62 62 0 0 1 0 62 Z" fill="url(#pielCereza)" />
            </g>
            <path d="M0 -62 C2 -72 6 -78 4 -66" stroke="#5b3a22" strokeWidth="4" fill="none" opacity={1 - abre} />
          </g>

          {/* Taza que se llena */}
          <g opacity={taza} transform={`translate(0 ${(1 - taza) * 70})`}>
            <ellipse cx="200" cy="366" rx="138" ry="14" fill="#e6dcdf" />
            <path d="M286 282 C330 278 334 330 284 326" fill="none" stroke="url(#loza)" strokeWidth="14" />
            <path d="M104 254 L296 254 C296 336 256 364 200 364 C144 364 104 336 104 254 Z" fill="url(#loza)" />
            <g clipPath="url(#dentroTaza)">
              <rect x="100" y={nivel} width="200" height="120" fill="#3b1d10" />
              <ellipse cx="200" cy={nivel} rx="100" ry="8" fill="#c48a55" opacity={Math.min(1, llena * 8)} />
              <ellipse cx="200" cy={nivel} rx="100" ry="8" fill="url(#crema)" opacity={Math.min(1, llena * 8)} />
            </g>
            <ellipse cx="200" cy="256" rx="96" ry="7" fill="none" stroke="#d8cfd2" strokeWidth="3" />
          </g>

          {/* Vapor */}
          <g className="viaje__vapor" opacity={vapor * 0.85}>
            <path d="M175 240 C160 215 190 200 172 172" />
            <path d="M205 236 C222 210 190 196 210 160" />
            <path d="M232 242 C246 218 220 206 236 180" />
          </g>
        </svg>
      </div>
    </section>
  );
}
