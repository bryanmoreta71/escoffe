import { useRef, useState } from 'react';

// Taza vista desde arriba: el arte latte gira despacio, sale vapor y el café hace ondas al tocarlo.

interface Onda {
  id: number;
  x: number;
  y: number;
}

const CENTRO = 300;
const RADIO_CAFE = 150;

function Corazon({ escala, y }: { escala: number; y: number }) {
  return (
    <path
      d="M0 -30 C18 -62 70 -40 0 32 C-70 -40 -18 -62 0 -30 Z"
      transform={`translate(0 ${y}) scale(${escala})`}
      fill="#f4e6d4"
      stroke="#8a5230"
      strokeWidth={3 / escala}
    />
  );
}

export function Taza() {
  const [ondas, setOndas] = useState<Onda[]>([]);
  const svg = useRef<SVGSVGElement>(null);
  const ultima = useRef(0);
  const siguiente = useRef(0);

  const ondear = (e: React.PointerEvent, forzar: boolean) => {
    const ahora = performance.now();
    if (!forzar && ahora - ultima.current < 140) return;
    const r = svg.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 600;
    const y = ((e.clientY - r.top) / r.height) * 600;
    if (Math.hypot(x - CENTRO, y - CENTRO) > RADIO_CAFE) return;
    ultima.current = ahora;
    const id = siguiente.current++;
    // shortcut: las ondas viven 1,6 s; con más de 8 a la vez se descarta la más vieja.
    setOndas((o) => [...o.slice(-7), { id, x, y }]);
    window.setTimeout(() => setOndas((o) => o.filter((n) => n.id !== id)), 1600);
  };

  return (
    <div className="taza">
      <svg
        ref={svg}
        viewBox="0 0 600 600"
        className="taza__svg"
        role="img"
        aria-label="Taza de café con arte latte vista desde arriba"
        onPointerMove={(e) => ondear(e, false)}
        onPointerDown={(e) => ondear(e, true)}
      >
        <defs>
          <radialGradient id="cafeTaza" cx="45%" cy="40%" r="65%">
            <stop offset="0" stopColor="#7a4424" />
            <stop offset="0.6" stopColor="#4a2314" />
            <stop offset="1" stopColor="#2a110a" />
          </radialGradient>
          <radialGradient id="plato" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e4d9dc" />
          </radialGradient>
          <clipPath id="superficie">
            <circle cx={CENTRO} cy={CENTRO} r={RADIO_CAFE} />
          </clipPath>
        </defs>

        <ellipse cx="318" cy="324" rx="282" ry="276" fill="#000" opacity="0.28" />
        <circle cx={CENTRO} cy={CENTRO} r="270" fill="url(#plato)" />
        <circle cx={CENTRO} cy={CENTRO} r="215" fill="none" stroke="#d9ced1" strokeWidth="2" />
        <rect x="455" y="282" width="110" height="40" rx="20" fill="url(#plato)" stroke="#d9ced1" strokeWidth="2" transform="rotate(28 300 300)" />
        <circle cx={CENTRO} cy={CENTRO} r="188" fill="url(#plato)" stroke="#d9ced1" strokeWidth="2" />
        <circle cx={CENTRO} cy={CENTRO} r={RADIO_CAFE + 8} fill="#b5733f" />
        <circle cx={CENTRO} cy={CENTRO} r={RADIO_CAFE} fill="url(#cafeTaza)" />

        <g clipPath="url(#superficie)">
          <g className="taza__arte" transform={`translate(${CENTRO} ${CENTRO})`}>
            <g className="taza__giro">
              <Corazon escala={1.75} y={30} />
              <Corazon escala={1.35} y={8} />
              <Corazon escala={1.05} y={-14} />
              <Corazon escala={0.72} y={-36} />
              <Corazon escala={0.42} y={-56} />
              <path d="M0 95 C-4 40 4 -20 0 -86" stroke="#8a5230" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          </g>
          {ondas.map((o) => (
            <circle key={o.id} className="taza__onda" cx={o.x} cy={o.y} r="70" />
          ))}
          <ellipse cx="250" cy="225" rx="70" ry="22" fill="#fff" opacity="0.08" transform="rotate(-30 250 225)" />
        </g>
      </svg>
      <svg viewBox="0 0 600 600" className="taza__vapor" aria-hidden="true">
        <path d="M250 330 C210 260 300 220 250 140" />
        <path d="M310 320 C350 250 270 210 320 120" />
        <path d="M360 340 C390 280 330 250 370 180" />
      </svg>
    </div>
  );
}
