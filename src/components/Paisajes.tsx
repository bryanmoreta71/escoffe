import type { CSSProperties, ReactNode } from 'react';

// Paisajes ilustrados de cada región, en un lienzo de 800x800. El empaque se apoya
// sobre el suelo en y≈745 (lo dibuja Regiones). Cada <Capa> tiene una profundidad `p`
// para el paralaje al mover el puntero; las clases animan los detalles (styles.css).

function Capa({ p, children }: { p: number; children: ReactNode }) {
  return (
    <g className="capa" style={{ '--p': p } as CSSProperties}>
      {children}
    </g>
  );
}

/** Repite un elemento con retrasos y posiciones distintas (hojas, notas, chispas...). */
function Particulas({ n, x0, x1, y, clase, children }: { n: number; x0: number; x1: number; y: number; clase: string; children: ReactNode }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${Math.round(x0 + (x1 - x0) * ((i * 0.618) % 1))} ${y + ((i * 37) % 80) - 40})`}>
          <g className={clase} style={{ animationDelay: `${(-i * 1.37).toFixed(2)}s`, animationDuration: `${6 + (i % 4) * 1.5}s` }}>
            {children}
          </g>
        </g>
      ))}
    </>
  );
}

/** Degradado vertical de varias paradas, repartidas a partes iguales. */
function Vertical({ id, colores }: { id: string; colores: string[] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {colores.map((c, i) => (
        <stop key={i} offset={i / (colores.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
}

function Sol({ id, x, y, r, color, halo }: { id: string; x: number; y: number; r: number; color: string; halo: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={halo} stopOpacity="0.85" />
          <stop offset="0.35" stopColor={halo} stopOpacity="0.35" />
          <stop offset="1" stopColor={halo} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="late" cx={x} cy={y} r={r * 4} fill={`url(#${id})`} />
      <circle cx={x} cy={y} r={r} fill={color} />
    </>
  );
}

/** Bruma horizontal que funde las capas lejanas con el cielo. */
function Bruma({ id, y, alto, color }: { id: string; y: number; alto: number; color: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.6" stopColor={color} stopOpacity="0.7" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect className="neblina" x="-100" y={y} width="1000" height={alto} fill={`url(#${id})`} />
    </>
  );
}

function Nube({ x, y, s = 1, color = '#fff' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="nube" fill={color}>
        <ellipse cx="0" cy="0" rx="80" ry="22" opacity="0.9" />
        <ellipse cx="-34" cy="-14" rx="42" ry="28" opacity="0.9" />
        <ellipse cx="26" cy="-20" rx="48" ry="34" opacity="0.95" />
        <ellipse cx="20" cy="-4" rx="70" ry="16" fill="#000" opacity="0.05" />
      </g>
    </g>
  );
}

/** Rama de cafeto con hojas brillantes y cerezas maduras. */
function Cafeto({ x, y, s = 1, giro = 0 }: { x: number; y: number; s?: number; giro?: number }) {
  const hoja = (hx: number, hy: number, r: number, k: number) => (
    <g key={k} transform={`translate(${hx} ${hy}) rotate(${r})`}>
      <path d="M0 0 C18 -16 56 -16 78 0 C56 16 18 16 0 0Z" fill={k % 2 ? '#2f6b3a' : '#3b7d45'} />
      <path d="M0 0 C26 -2 52 -2 78 0" stroke="#a9cf8f" strokeWidth="1.5" opacity="0.6" fill="none" />
      <path d="M6 -3 C24 -11 48 -11 66 -4" stroke="#fff" strokeWidth="2" opacity="0.18" fill="none" />
    </g>
  );
  const cereza = (cx: number, cy: number, k: number) => (
    <g key={`c${k}`}>
      <circle cx={cx} cy={cy} r="10" fill="url(#cerezaCafe)" />
      <circle cx={cx - 3} cy={cy - 4} r="2.5" fill="#fff" opacity="0.6" />
    </g>
  );
  const hojas: [number, number, number][] = [
    [40, -6, -40],
    [40, -6, 30],
    [110, -18, -50],
    [110, -18, 35],
    [180, -22, -35],
    [180, -22, 40],
    [228, -20, -10],
  ];
  const cerezas: [number, number][] = [
    [70, 2],
    [82, -4],
    [76, 12],
    [146, -10],
    [158, -16],
    [152, 0],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
      <g className="viento-suave">
        <defs>
          <radialGradient id="cerezaCafe" cx="35%" cy="35%" r="70%">
            <stop offset="0" stopColor="#ef4b5f" />
            <stop offset="0.6" stopColor="#a5132f" />
            <stop offset="1" stopColor="#5a0d1c" />
          </radialGradient>
        </defs>
        <path d="M0 0 C60 -10 140 -30 230 -20" stroke="#5b3a22" strokeWidth="6" fill="none" strokeLinecap="round" />
        {hojas.map(([hx, hy, r], k) => hoja(hx, hy, r, k))}
        {cerezas.map(([cx, cy], k) => cereza(cx, cy, k))}
      </g>
    </g>
  );
}

function Ecuador() {
  const estrellas: [number, number][] = [
    [90, 80],
    [210, 40],
    [330, 120],
    [520, 60],
    [690, 110],
    [760, 30],
  ];
  return (
    <>
      <defs>
        <Vertical id="ecuCielo" colores={['#3a0c1a', '#8c1f3a', '#e0705f', '#ffcf9a']} />
        <Vertical id="ecuLejos" colores={['#d58a86', '#b8606c']} />
        <Vertical id="ecuMedio" colores={['#9a3448', '#6e1c31']} />
        <Vertical id="ecuSuelo" colores={['#5a1424', '#2e0b14']} />
      </defs>
      <rect width="800" height="800" fill="url(#ecuCielo)" />
      <Capa p={0.15}>
        <g fill="#ffe6c4">
          {estrellas.map(([x, y]) => (
            <circle key={x} className="titila" cx={x} cy={y} r="1.8" />
          ))}
        </g>
        <Sol id="ecuSol" x={330} y={470} r={62} color="#ffe2b0" halo="#ffbe7a" />
      </Capa>
      <Capa p={0.3}>
        <path d="M0 480 L80 430 L150 455 L240 400 L320 450 L400 420 L470 470 L600 300 Q612 290 624 300 L760 470 L800 450 V560 H0Z" fill="url(#ecuLejos)" />
        <path d="M600 300 Q612 290 624 300 L653 336 L640 330 L628 344 L614 330 L600 340 L586 332 L572 336Z" fill="#fff4ea" />
        <path d="M624 300 L760 470 L700 470 L640 380 L628 344Z" fill="#7a1d33" opacity="0.25" />
        <Bruma id="ecuBruma" y={430} alto={110} color="#f6b28c" />
      </Capa>
      <Capa p={0.55}>
        <path d="M0 560 L90 500 L170 530 L260 470 L360 540 L450 500 L560 560 L660 490 L800 540 V640 H0Z" fill="url(#ecuMedio)" />
        <path d="M260 470 L360 540 L300 540 Z M660 490 L800 540 L720 540Z" fill="#2e0b14" opacity="0.25" />
        <g transform="translate(120 520)">
          <path d="M-14 0 L-10 -78 L10 -78 L14 0Z" fill="#3a0c1a" />
          <circle cy="-92" r="16" fill="#3a0c1a" />
          <path d="M-16 -92 H16 M0 -108 V-76" stroke="#ffcf9a" strokeWidth="1.5" opacity="0.6" />
        </g>
      </Capa>
      <Capa p={0.85}>
        <path d="M0 650 C200 620 420 630 560 640 C680 648 760 630 800 634 V800 H0Z" fill="url(#ecuSuelo)" />
        <path className="linea-ecuador" d="M-20 770 L820 700" stroke="#ffcf9a" strokeWidth="4" strokeDasharray="18 14" />
        <text x="600" y="778" fill="#ffcf9a" fontFamily="Darker Grotesque, sans-serif" fontWeight="800" fontSize="34" opacity="0.9">
          0° 0′ 0″
        </text>
      </Capa>
      <g className="vuela">
        <path d="M0 0 C24 -16 44 -18 62 -2 C80 -18 100 -16 124 0 C100 -6 82 -2 62 8 C42 -2 24 -6 0 0Z" fill="#2e0b14" />
      </g>
    </>
  );
}

function Imbabura() {
  const parches = [
    ['M90 520 L190 492 L230 528 L120 552Z', '#b9c27a'],
    ['M190 492 L300 478 L320 512 L230 528Z', '#d3be76'],
    ['M500 480 L610 486 L640 520 L530 516Z', '#9fb466'],
    ['M610 486 L720 500 L740 534 L640 520Z', '#c7b169'],
    ['M120 552 L230 528 L260 560 L150 576Z', '#8fa75a'],
    ['M530 516 L640 520 L660 556 L550 552Z', '#b4bf6c'],
  ] as const;
  return (
    <>
      <defs>
        <Vertical id="imbCielo" colores={['#6aa3c6', '#b9d8e6', '#f1efe6']} />
        <Vertical id="imbVolcan" colores={['#6b7752', '#4c5a39', '#3b4a2e']} />
        <Vertical id="imbLago" colores={['#5f93ab', '#3d6f87']} />
        <Vertical id="imbOrilla" colores={['#8ea35e', '#5d7a3e']} />
      </defs>
      <rect width="800" height="800" fill="url(#imbCielo)" />
      <Capa p={0.1}>
        <Nube x={130} y={130} s={0.9} />
        <Nube x={650} y={90} s={0.7} />
      </Capa>
      <Capa p={0.25}>
        <path d="M520 470 L640 330 Q660 316 680 332 L800 440 V480 H520Z" fill="#a9bccb" />
        <path d="M640 330 Q660 316 680 332 L700 352 L684 348 L672 360 L658 348 L644 356 L630 344Z" fill="#fff" />
        <path d="M0 470 L90 420 L160 450 L260 410 L300 480 H0Z" fill="#a3b6c2" />
      </Capa>
      <Capa p={0.45}>
        <path d="M110 540 L340 220 Q400 170 460 220 L700 540Z" fill="url(#imbVolcan)" />
        <path d="M400 186 L460 220 L700 540 L520 540 L430 330Z" fill="#26331c" opacity="0.28" />
        <g stroke="#2f3c23" strokeWidth="2" opacity="0.45" fill="none">
          <path d="M370 230 L300 380 M392 214 L360 400 M420 214 L452 420 M444 226 L540 400" />
        </g>
        <Nube x={400} y={214} s={0.85} />
        <path d="M0 500 C160 470 300 476 400 488 C520 476 660 470 800 494 V600 H0Z" fill="#8ea35e" />
        {parches.map(([d, c]) => (
          <path key={d} d={d} fill={c} stroke="#6b7f45" strokeWidth="1.5" />
        ))}
        <g fill="#4d6a34">
          {[120, 160, 200, 240, 520, 560, 600, 640, 680].map((x, i) => (
            <circle key={x} cx={x} cy={i < 4 ? 548 - i * 8 : 530 + (i - 4) * 3} r="6" />
          ))}
        </g>
      </Capa>
      <Capa p={0.6}>
        <rect y="580" width="800" height="90" fill="url(#imbLago)" />
        <path d="M110 580 L340 700 Q400 730 460 700 L700 580Z" fill="#3b4a2e" opacity="0.22" />
        <g className="brillo" stroke="#e3f3f8" strokeWidth="3" strokeLinecap="round" opacity="0.8">
          <path d="M60 600 H120 M300 618 H390 M560 604 H620 M200 646 H250 M640 650 H700" />
        </g>
      </Capa>
      <Capa p={0.9}>
        <path d="M0 668 C200 650 600 656 800 664 V800 H0Z" fill="url(#imbOrilla)" />
        <g stroke="#6b7f45" strokeWidth="4" strokeLinecap="round" className="viento">
          <path d="M40 700 L30 610 M56 702 L66 600 M72 704 L80 630 M88 706 L92 640" />
        </g>
        <g transform="translate(600 610) scale(0.82)">
          <g className="respira">
            <path d="M0 100 C0 42 40 32 110 34 C150 36 170 42 172 72 L170 100 L162 160 L150 160 L150 106 L120 108 L116 160 L104 160 L100 104 L54 104 L46 160 L34 160 L32 104 L22 106 L18 160 L6 160Z" fill="#f4ebdf" />
            <path d="M0 100 C10 110 160 110 170 100 L162 160 L150 160 L150 106 L120 108 L116 160 L104 160 L100 104 L54 104 L46 160 L34 160 L32 104 L22 106 L18 160 L6 160Z" fill="#d9c9b4" opacity="0.6" />
            <path d="M148 52 L150 -40 C152 -64 184 -66 190 -46 L198 -30 L180 -24 L176 52Z" fill="#f4ebdf" />
            <path d="M156 -56 L150 -84 L166 -62Z M174 -60 L176 -88 L186 -62Z" fill="#e2d2bd" />
            <path d="M150 -86 l-6 -8 M176 -90 l2 -10" stroke="#ec6a7d" strokeWidth="5" strokeLinecap="round" />
            <circle cx="180" cy="-40" r="4" fill="#2e0b14" />
            <path d="M28 44 H164" stroke="#8c1029" strokeWidth="12" />
            <path d="M28 44 H164" stroke="#ec6a7d" strokeWidth="4" strokeDasharray="8 6" />
          </g>
        </g>
      </Capa>
    </>
  );
}

function Amazonas() {
  const fila = (y: number, r: number, color: string, k: number) =>
    Array.from({ length: 10 }, (_, i) => (
      <circle key={i} cx={i * 90 + ((k * 37) % 60) - 20} cy={y + Math.sin(i * 1.7 + k) * 18} r={r + Math.cos(i * 2.3 + k) * 14} fill={color} />
    ));
  const hojaGrande = (x: number, r: number, color: string) => (
    <g transform={`translate(${x} 800) rotate(${r})`}>
      <path d="M0 0 C40 -160 160 -220 220 -180 C200 -100 120 -20 0 0Z" fill={color} />
      <path d="M0 0 C60 -60 120 -130 210 -178" stroke="#5f9a6a" strokeWidth="3" fill="none" />
    </g>
  );
  return (
    <>
      <defs>
        <Vertical id="amaCielo" colores={['#dff0d2', '#8fbf8c', '#3f7a52']} />
        <Vertical id="amaRio" colores={['#cfe6d8', '#7fb0a2', '#4b8577']} />
        <Vertical id="amaSuelo" colores={['#2c5a37', '#173a24']} />
        <linearGradient id="amaRayo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fffbe6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#amaCielo)" />
      <Capa p={0.15}>
        {fila(380, 70, '#7fae84', 1)}
        <rect y="380" width="800" height="200" fill="#7fae84" />
        <Bruma id="amaBruma1" y={360} alto={120} color="#e7f3e3" />
      </Capa>
      <Capa p={0.35}>
        {fila(470, 70, '#4f8a5c', 2)}
        <rect y="470" width="800" height="200" fill="#4f8a5c" />
        <path d="M360 800 C420 700 300 640 380 590 C430 560 470 550 480 520 L500 520 C500 570 430 600 420 640 C400 700 520 740 520 800Z" fill="url(#amaRio)" />
        <path className="brillo" d="M400 600 L430 590 M440 680 L470 676" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <Bruma id="amaBruma2" y={470} alto={90} color="#d9ecdc" />
      </Capa>
      <g className="rayos" fill="url(#amaRayo)">
        <path d="M250 0 L320 0 L520 640 L380 640Z" />
        <path d="M420 0 L460 0 L640 600 L560 600Z" />
      </g>
      <Capa p={0.6}>
        <path d="M-20 160 C120 150 240 190 330 170" stroke="#3a2416" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M120 162 C140 124 180 126 176 154Z M270 176 C300 140 330 150 316 174Z" fill="#3b7d45" />
        <g transform="translate(210 30)">
          <g className="tucan">
            <ellipse cx="0" cy="66" rx="40" ry="66" fill="#141414" />
            <ellipse cx="-10" cy="50" rx="12" ry="30" fill="#fff" opacity="0.08" />
            <path d="M-18 8 C-28 46 -10 72 20 64 C30 36 24 8 -18 8Z" fill="#f8e7a1" />
            <path d="M16 18 C70 0 134 18 152 44 C116 46 64 44 20 44Z" fill="#f39a32" />
            <path d="M20 32 C70 36 116 42 152 44 C116 54 64 52 20 44Z" fill="#d9451f" />
            <path d="M134 30 C144 36 150 40 152 44 L134 44Z" fill="#141414" />
            <path d="M30 24 C60 18 90 20 110 28" stroke="#fff" strokeWidth="2" opacity="0.35" fill="none" />
            <circle cx="6" cy="22" r="9" fill="#7fd0ea" />
            <circle cx="6" cy="22" r="4" fill="#141414" />
            <path d="M-12 126 L-20 160 L8 134Z" fill="#141414" />
          </g>
        </g>
        {[60, 720].map((x, i) => (
          <path key={x} className="liana" d={`M${x} -10 C${x + 26} 110 ${x - 26} 220 ${x + 8} ${280 + i * 60}`} stroke="#1f4a2c" strokeWidth="6" fill="none" />
        ))}
      </Capa>
      <Capa p={0.9}>
        <path d="M0 700 C200 680 600 690 800 700 V800 H0Z" fill="url(#amaSuelo)" />
        {hojaGrande(-20, -30, '#1e5a32')}
        {hojaGrande(820, 200, '#245f38')}
        <g transform="translate(690 640)">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M0 ${-i * 26} l${i % 2 ? 30 : -30} -14 l${i % 2 ? -12 : 12} 22Z`} fill={i % 2 ? '#f2b33d' : '#d92b3a'} />
          ))}
          <path d="M0 10 V-90" stroke="#2c5a37" strokeWidth="4" />
        </g>
      </Capa>
      <Particulas n={7} x0={40} x1={760} y={-30} clase="hoja">
        <path d="M0 0 C12 -9 26 -5 30 7 C18 12 6 10 0 0Z" fill="#79b36d" />
      </Particulas>
    </>
  );
}

function Manabi() {
  const ola = 'q30 -9 60 0' + ' t60 0'.repeat(15);
  return (
    <>
      <defs>
        <Vertical id="manCielo" colores={['#f39a78', '#fcc596', '#fff0da']} />
        <Vertical id="manMar" colores={['#2f7f9d', '#58a6b8', '#8cc8c9']} />
        <Vertical id="manArena" colores={['#f6dfb2', '#e6bf86']} />
      </defs>
      <rect width="800" height="800" fill="url(#manCielo)" />
      <Capa p={0.1}>
        <Nube x={170} y={170} s={0.8} color="#ffe6d2" />
        <Sol id="manSol" x={560} y={440} r={58} color="#ffd08a" halo="#ffb36b" />
      </Capa>
      <Capa p={0.35}>
        <rect y="452" width="800" height="200" fill="url(#manMar)" />
        <path d="M0 452 H800 V458 H0Z" fill="#26708c" />
        <g className="brillo" fill="#ffe0a3">
          <rect x="530" y="470" width="60" height="4" rx="2" />
          <rect x="510" y="490" width="100" height="4" rx="2" />
          <rect x="540" y="512" width="44" height="4" rx="2" />
          <rect x="500" y="536" width="120" height="5" rx="2" />
        </g>
        <g className="ola" stroke="#e2f3f3" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8">
          <path d={`M-80 560 ${ola}`} />
          <path d={`M-50 600 ${ola}`} opacity="0.5" />
        </g>
      </Capa>
      <Capa p={0.6}>
        <path className="espuma" d="M0 640 C160 626 340 640 520 632 C640 626 720 640 800 630 V660 H0Z" fill="#f8fdfc" opacity="0.85" />
        <path d="M0 652 C300 636 600 648 800 640 V800 H0Z" fill="url(#manArena)" />
        <g stroke="#d9b075" strokeWidth="2" fill="none" opacity="0.6">
          <path d="M60 720 C120 714 180 716 220 722 M560 770 C620 764 680 766 740 772 M80 780 C140 774 200 776 260 782" />
        </g>
      </Capa>
      <Capa p={0.9}>
        <g transform="translate(110 740)">
          <path d="M0 0 C-6 -120 20 -240 70 -330" stroke="#6b4a2c" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M0 0 C-6 -120 20 -240 70 -330" stroke="#8a6440" strokeWidth="16" strokeDasharray="4 14" fill="none" />
          <g transform="translate(70 -330)">
            <g className="palma">
              {[-160, -120, -70, -20, 30, 80, 130].map((r) => (
                <g key={r} transform={`rotate(${r})`}>
                  <path d="M0 0 C50 -20 110 -10 150 30" stroke="#2f6b3a" strokeWidth="5" fill="none" />
                  {Array.from({ length: 8 }, (_, i) => (
                    <path key={i} d={`M${18 + i * 16} ${-6 - Math.sin(i / 2.5) * 6} l${10 - i} ${26 - i * 1.6}`} stroke={i % 2 ? '#3f7a46' : '#4d8a50'} strokeWidth="5" strokeLinecap="round" />
                  ))}
                </g>
              ))}
              <circle r="10" fill="#6b4a2c" />
            </g>
          </g>
        </g>
        <g transform="translate(660 726) scale(0.6)">
          <ellipse cx="6" cy="18" rx="168" ry="30" fill="#c99c5e" opacity="0.5" />
          <ellipse cx="0" cy="0" rx="160" ry="38" fill="#ecd395" />
          <path d="M-80 0 C-84 -70 -60 -100 0 -100 C60 -100 84 -70 80 0 C40 12 -40 12 -80 0Z" fill="#f2dda4" />
          <path d="M20 -98 C60 -96 84 -70 80 0 C60 6 40 8 30 8Z" fill="#d6bd7e" opacity="0.6" />
          <path d="M-82 -14 C-40 -2 40 -2 82 -14 L80 4 C40 14 -40 14 -80 4Z" fill="#5a1424" />
          <g stroke="#cdb073" strokeWidth="2" fill="none">
            <path d="M-60 -40 C-20 -30 20 -30 60 -40 M-50 -70 C-20 -62 20 -62 50 -70 M-120 6 C-60 22 60 22 120 6" />
          </g>
        </g>
      </Capa>
      <g className="vuela vuela--lenta">
        <path d="M0 0 C18 -14 32 -14 44 0 C56 -14 70 -14 88 0 C70 -5 56 -2 44 7 C32 -2 18 -5 0 0Z" fill="#3b1d10" />
      </g>
    </>
  );
}

function Loja() {
  const estrellas: [number, number][] = [
    [80, 60],
    [190, 120],
    [300, 50],
    [460, 100],
    [600, 40],
    [720, 130],
    [380, 170],
  ];
  return (
    <>
      <defs>
        <Vertical id="lojCielo" colores={['#3e4f7e', '#9c86a8', '#f2c3a6']} />
        <Vertical id="lojLejos" colores={['#7d8fae', '#6a7d9c']} />
        <Vertical id="lojMedio" colores={['#4f7563', '#3b5c4c']} />
        <Vertical id="lojSuelo" colores={['#3f6b45', '#263f2b']} />
        <linearGradient id="lojMadera" x1="0" x2="1">
          <stop offset="0" stopColor="#e0a464" />
          <stop offset="0.5" stopColor="#c07a3c" />
          <stop offset="1" stopColor="#7d4420" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#lojCielo)" />
      <Capa p={0.1}>
        <g fill="#fff">
          {estrellas.map(([x, y]) => (
            <circle key={x} className="titila" cx={x} cy={y} r="2" />
          ))}
        </g>
        <circle cx="640" cy="200" r="34" fill="#fbf1de" />
        <circle cx="654" cy="192" r="30" fill="#8f86ab" opacity="0.6" />
      </Capa>
      <Capa p={0.3}>
        <path d="M0 520 C120 440 240 460 340 500 C460 420 600 410 800 480 V600 H0Z" fill="url(#lojLejos)" />
        <Bruma id="lojBruma" y={470} alto={90} color="#e8c0b2" />
      </Capa>
      <Capa p={0.55}>
        <path d="M0 610 C160 540 340 550 460 590 C580 540 700 540 800 570 V700 H0Z" fill="url(#lojMedio)" />
        <g fill="#ffd27a">
          {[480, 500, 520, 545, 565, 590, 610, 630, 660].map((x, i) => (
            <circle key={x} className="titila" cx={x} cy={584 - (i % 3) * 8} r="2.6" style={{ animationDelay: `${-i * 0.4}s` }} />
          ))}
        </g>
      </Capa>
      <Capa p={0.9}>
        <path d="M0 690 C240 670 560 680 800 690 V800 H0Z" fill="url(#lojSuelo)" />
        <g transform="translate(150 745) rotate(-12)">
          <g className="respira">
            <rect x="-12" y="-560" width="24" height="300" rx="4" fill="#4a2a17" />
            <rect x="-20" y="-620" width="40" height="70" rx="8" fill="#3b1d10" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={i % 2 ? 24 : -24} cy={-608 + i * 20} r="5" fill="#e8d7b0" />
            ))}
            <path d="M0 -280 C64 -280 88 -240 78 -196 C72 -170 64 -160 72 -134 C92 -78 82 0 0 0 C-82 0 -92 -78 -72 -134 C-64 -160 -72 -170 -78 -196 C-88 -240 -64 -280 0 -280Z" fill="url(#lojMadera)" />
            <path d="M-40 -260 C-60 -230 -60 -200 -50 -180" stroke="#fff" strokeWidth="6" opacity="0.25" fill="none" strokeLinecap="round" />
            <circle cx="0" cy="-176" r="28" fill="#2e0b14" />
            <circle cx="0" cy="-176" r="34" fill="none" stroke="#5a1424" strokeWidth="5" strokeDasharray="3 3" />
            <rect x="-30" y="-74" width="60" height="12" rx="3" fill="#3b1d10" />
            <g stroke="#f3eef0" strokeWidth="1.2" opacity="0.85">
              <path d="M-9 -610 V-68 M-3 -610 V-68 M3 -610 V-68 M9 -610 V-68" />
            </g>
          </g>
        </g>
      </Capa>
      <Particulas n={6} x0={230} x1={620} y={330} clase="nota">
        <g fill="#fbe7d6">
          <ellipse cx="0" cy="0" rx="10" ry="7.5" transform="rotate(-20)" />
          <rect x="7.5" y="-40" width="3.5" height="40" />
          <path d="M11 -40 C25 -32 28 -20 21 -10 C23 -20 18 -27 11 -29Z" />
        </g>
      </Particulas>
    </>
  );
}

function Galapagos() {
  return (
    <>
      <defs>
        <Vertical id="galCielo" colores={['#74c3dc', '#bfe6ee', '#f3f8f4']} />
        <Vertical id="galMar" colores={['#2a8fa3', '#3fb3b8', '#8fdad2']} />
        <Vertical id="galLava" colores={['#4a4850', '#2b2a30']} />
        <radialGradient id="galCaparazon" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#7d7a58" />
          <stop offset="1" stopColor="#3f3d2a" />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill="url(#galCielo)" />
      <Capa p={0.1}>
        <Sol id="galSol" x={640} y={150} r={40} color="#fffbe8" halo="#fff6c8" />
        <Nube x={210} y={150} s={0.8} />
      </Capa>
      <Capa p={0.3}>
        <path d="M360 500 C420 420 520 410 600 470 C640 450 700 460 740 500Z" fill="#7a8590" />
        <path d="M0 500 C40 470 90 470 120 490 L140 500Z" fill="#8a949e" />
        <rect y="496" width="800" height="200" fill="url(#galMar)" />
        <g className="brillo" stroke="#e9fbf9" strokeWidth="3" strokeLinecap="round">
          <path d="M80 530 H150 M420 540 H520 M260 580 H320 M600 560 H680 M120 620 H180" />
        </g>
      </Capa>
      <Capa p={0.55}>
        <path d="M80 600 L118 330 Q126 300 136 330 L170 600Z" fill="#5a5862" />
        <path d="M128 312 L170 600 L140 600 L126 400Z" fill="#2b2a30" opacity="0.35" />
        <path d="M0 640 C120 610 240 620 360 640 L360 660 H0Z" fill="#3a3940" />
      </Capa>
      <Capa p={0.9}>
        <path d="M0 700 C200 670 420 680 600 690 C700 696 760 684 800 690 V800 H0Z" fill="url(#galLava)" />
        <path className="espuma" d="M0 704 C200 674 420 684 600 694 C700 700 760 688 800 694" stroke="#e9fbf9" strokeWidth="5" fill="none" opacity="0.7" />
        <g transform="translate(740 700)" fill="#5c8a4a">
          <rect x="-8" y="-110" width="16" height="110" rx="6" fill="#6b5a3a" />
          <ellipse cx="-26" cy="-130" rx="22" ry="34" transform="rotate(-25 -26 -130)" />
          <ellipse cx="24" cy="-156" rx="20" ry="32" transform="rotate(20 24 -156)" />
          <ellipse cx="-2" cy="-196" rx="19" ry="29" fill="#6c9c56" />
        </g>
        <g transform="translate(115 738) scale(0.42)">
          <ellipse cx="0" cy="40" rx="220" ry="24" fill="#000" opacity="0.25" />
          <path d="M-190 40 L-174 90 L-134 90 L-136 40Z M120 40 L130 90 L170 90 L160 30Z" fill="#6a6a52" />
          <path d="M-210 50 C-210 -90 -100 -160 0 -160 C110 -160 210 -90 210 50Z" fill="url(#galCaparazon)" />
          <g stroke="#2f2e1e" strokeWidth="6" fill="none" strokeLinejoin="round">
            <path d="M-60 -120 L60 -120 L90 -50 L40 10 L-40 10 L-90 -50Z" />
            <path d="M-60 -120 L-130 -90 M60 -120 L130 -90 M-90 -50 L-184 -20 M90 -50 L184 -20 M-40 10 L-60 50 M40 10 L60 50" />
          </g>
          <path d="M-80 -130 C-40 -150 20 -150 60 -136" stroke="#fff" strokeWidth="8" opacity="0.15" fill="none" strokeLinecap="round" />
          <path d="M-220 50 C-160 70 160 70 220 50 L220 62 C160 82 -160 82 -220 62Z" fill="#7a7a5e" />
          <g className="cabeza-tortuga">
            <path d="M190 10 C240 -20 270 -50 300 -50 C340 -50 350 -10 320 4 C290 16 250 30 200 40Z" fill="#83806a" />
            <path d="M210 30 C250 20 280 8 310 -2" stroke="#5e5b48" strokeWidth="3" fill="none" />
            <circle cx="314" cy="-28" r="5" fill="#141414" />
          </g>
        </g>
      </Capa>
    </>
  );
}

function Zaruma() {
  return (
    <>
      <defs>
        <Vertical id="zarCielo" colores={['#f0b85a', '#f7d98d', '#fcefcf']} />
        <Vertical id="zarLejos" colores={['#9fae6a', '#7f9256']} />
        <Vertical id="zarMedio" colores={['#6f8a45', '#4e6a32']} />
        <Vertical id="zarSuelo" colores={['#8a6a2e', '#5a4219']} />
      </defs>
      <rect width="800" height="800" fill="url(#zarCielo)" />
      <Capa p={0.1}>
        <Sol id="zarSol" x={620} y={210} r={56} color="#fff3cc" halo="#ffd77a" />
      </Capa>
      <Capa p={0.3}>
        <path d="M0 470 C120 380 260 390 380 440 C500 370 640 370 800 430 V560 H0Z" fill="url(#zarLejos)" />
        <Bruma id="zarBruma" y={420} alto={100} color="#fbe3a8" />
      </Capa>
      <Capa p={0.55}>
        <path d="M0 580 C140 470 300 440 420 470 C560 500 680 470 800 500 V680 H0Z" fill="url(#zarMedio)" />
        <g transform="translate(150 440)">
          {[0, 46, 92, 138, 196, 242, 288].map((x, i) => (
            <g key={x} transform={`translate(${x} ${(i % 3) * 14 + 30 - (i > 3 ? 20 : 0)})`}>
              <rect width="40" height="40" fill="#f6efe3" />
              <rect x="22" width="18" height="40" fill="#d9cdb8" />
              <path d="M-5 0 L20 -20 L45 0Z" fill="#a5442e" />
              <rect x="4" y="14" width="34" height="5" fill="#7a3d22" />
              <rect x="14" y="22" width="12" height="18" fill="#6b3a1f" />
            </g>
          ))}
          <g transform="translate(330 -60)">
            <rect width="56" height="110" fill="#f6efe3" />
            <rect x="34" width="22" height="110" fill="#ddd0ba" />
            <rect x="12" y="-66" width="32" height="66" fill="#f6efe3" />
            <path d="M12 -66 L28 -104 L44 -66Z" fill="#5a1424" />
            <circle cx="28" cy="-36" r="8" fill="#d9a441" />
            <path d="M16 110 V78 A12 12 0 0 1 40 78 V110Z" fill="#6b3a1f" />
          </g>
        </g>
      </Capa>
      <Capa p={0.9}>
        <path d="M0 690 C220 666 560 676 800 684 V800 H0Z" fill="url(#zarSuelo)" />
        <g fill="#ffd864">
          <ellipse cx="120" cy="760" rx="14" ry="6" />
          <ellipse cx="700" cy="740" rx="12" ry="5" />
        </g>
        <Cafeto x={-30} y={650} giro={-8} />
        <Cafeto x={830} y={620} s={0.95} giro={190} />
      </Capa>
      <Particulas n={10} x0={40} x1={760} y={600} clase="chispa">
        <path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z" fill="#fff6c9" />
      </Particulas>
    </>
  );
}

function Vilcabamba() {
  return (
    <>
      <defs>
        <Vertical id="vilCielo" colores={['#9fcfd9', '#d3ebe0', '#f8f3e2']} />
        <Vertical id="vilCerro" colores={['#6a8f5c', '#4a6b44']} />
        <Vertical id="vilValle" colores={['#a6c47f', '#7fa15f']} />
        <Vertical id="vilSuelo" colores={['#6f9a50', '#46703a']} />
      </defs>
      <rect width="800" height="800" fill="url(#vilCielo)" />
      <Capa p={0.1}>
        <Sol id="vilSol" x={160} y={170} r={46} color="#fff6d6" halo="#fff0b0" />
        <Nube x={560} y={130} s={0.8} />
      </Capa>
      <Capa p={0.35}>
        <path d="M120 540 L300 250 L360 320 L440 200 L640 540Z" fill="url(#vilCerro)" />
        <path d="M440 200 L640 540 L520 540 L430 330 Z M300 250 L360 320 L330 360Z" fill="#2f4a2b" opacity="0.3" />
        <path d="M560 540 C640 470 720 460 800 480 V540Z" fill="#88a674" />
        <Bruma id="vilBruma" y={470} alto={110} color="#f2f6ea" />
      </Capa>
      <Capa p={0.6}>
        <path d="M0 600 C200 560 500 560 800 590 V700 H0Z" fill="url(#vilValle)" />
        <path d="M0 660 C200 640 360 676 560 656 C660 646 740 662 800 656 V672 C740 678 660 662 560 672 C360 692 200 656 0 676Z" fill="#9ccfd2" />
        <path className="brillo" d="M120 664 H170 M470 668 H520" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </Capa>
      <Capa p={0.9}>
        <path d="M0 700 C260 680 560 690 800 696 V800 H0Z" fill="url(#vilSuelo)" />
        {[70, 730].map((x, i) => (
          <g key={x} transform={`translate(${x} 720)`}>
            <path d="M-6 0 C-4 -60 4 -120 0 -180" stroke="#7a5a3a" strokeWidth="12" fill="none" />
            <g className="viento-suave">
              <ellipse cx={i ? -10 : 10} cy="-200" rx="60" ry="44" fill="#4f7a43" />
              <ellipse cx={i ? 20 : -20} cy="-170" rx="46" ry="34" fill="#5c8a4c" />
              <ellipse cx="0" cy="-230" rx="36" ry="26" fill="#6a9a56" />
            </g>
          </g>
        ))}
        <Cafeto x={-40} y={780} s={0.8} giro={-20} />
      </Capa>
      <Particulas n={5} x0={240} x1={640} y={380} clase="mariposa">
        <g className="alas">
          <path d="M0 0 C-18 -22 -30 -6 -20 6 C-26 16 -10 20 0 4Z" fill="#ec6a7d" />
          <path d="M0 0 C18 -22 30 -6 20 6 C26 16 10 20 0 4Z" fill="#ec6a7d" />
        </g>
      </Particulas>
    </>
  );
}

export const paisajes: Record<string, () => ReactNode> = {
  ecuador: Ecuador,
  imbabura: Imbabura,
  amazonas: Amazonas,
  manabi: Manabi,
  loja: Loja,
  galapagos: Galapagos,
  zaruma: Zaruma,
  vilcabamba: Vilcabamba,
};
