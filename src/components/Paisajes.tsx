import type { CSSProperties, ReactNode } from 'react';

// Paisajes ilustrados de cada región (viewBox 1600x900). Cada <Capa> se desplaza
// según su profundidad `p` al cambiar de diapositiva; las clases animan detalles.

function Capa({ p, children }: { p: number; children: ReactNode }) {
  return (
    <g className="capa" style={{ '--p': p } as CSSProperties}>
      {children}
    </g>
  );
}

/** Repite un elemento con retrasos y posiciones distintas para las partículas. */
function Particulas({ n, x0, x1, y, clase, children }: { n: number; x0: number; x1: number; y: number; clase: string; children: ReactNode }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + ((x1 - x0) * ((i * 0.618) % 1));
        const dy = ((i * 37) % 90) - 45;
        return (
          <g key={i} transform={`translate(${Math.round(x)} ${y + dy})`}>
            <g className={clase} style={{ animationDelay: `${(-i * 1.37).toFixed(2)}s`, animationDuration: `${6 + (i % 4) * 1.5}s` }}>
              {children}
            </g>
          </g>
        );
      })}
    </>
  );
}

function Cielo({ id, de, a }: { id: string; de: string; a: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={de} />
          <stop offset="1" stopColor={a} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
    </>
  );
}

function Nube({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="nube">
        <ellipse cx="0" cy="0" rx="90" ry="30" fill="#fff" opacity="0.85" />
        <ellipse cx="-40" cy="-18" rx="50" ry="34" fill="#fff" opacity="0.85" />
        <ellipse cx="30" cy="-24" rx="56" ry="40" fill="#fff" opacity="0.85" />
      </g>
    </g>
  );
}

function Ecuador() {
  return (
    <>
      <Cielo id="cEcu" de="#4a0f1e" a="#f4a582" />
      <Capa p={0.2}>
        <circle className="late" cx="900" cy="590" r="170" fill="#ffd9a0" opacity="0.35" />
        <circle cx="900" cy="590" r="120" fill="#ffe7bd" />
      </Capa>
      <Capa p={0.4}>
        <path d="M0 600 L120 520 L220 560 L360 430 L470 520 L560 480 L700 560 L820 470 L930 540 L1060 400 L1180 520 L1300 470 L1440 540 L1600 480 V900 H0Z" fill="#b8475c" />
      </Capa>
      <Capa p={0.7}>
        <path d="M0 690 L180 610 L320 660 L480 570 L640 670 L820 610 L1000 690 L1180 600 L1380 670 L1600 610 V900H0Z" fill="#7a1d33" />
      </Capa>
      <Capa p={1}>
        <path d="M0 770 C300 730 600 750 800 760 C1000 770 1300 730 1600 760 V900 H0Z" fill="#4a0f1e" />
        <path d="M0 832 L1600 812" stroke="#ffd9a0" strokeWidth="5" strokeDasharray="22 16" className="linea-ecuador" />
        <text x="1180" y="800" fill="#ffd9a0" fontFamily="Darker Grotesque, sans-serif" fontWeight="800" fontSize="44">
          0° 0′ 0″
        </text>
      </Capa>
      <g className="vuela">
        <path d="M0 0 C30 -18 50 -18 70 0 C90 -18 110 -18 140 0 C110 -8 90 -4 70 8 C50 -4 30 -8 0 0Z" fill="#2e0b14" />
      </g>
    </>
  );
}

function Imbabura() {
  const parches = [
    ['M560 700 L700 660 L760 720 L620 760Z', '#a7b866'],
    ['M700 660 L860 640 L900 700 L760 720Z', '#c9b56a'],
    ['M860 640 L1020 650 L1040 710 L900 700Z', '#7f9a4e'],
    ['M620 760 L760 720 L800 770 L660 800Z', '#93a95a'],
    ['M760 720 L900 700 L930 760 L800 770Z', '#b8a14f'],
    ['M900 700 L1040 710 L1060 760 L930 760Z', '#a3b862'],
  ] as const;
  return (
    <>
      <Cielo id="cImb" de="#9fc7d6" a="#eef3f1" />
      <Capa p={0.15}>
        <Nube x={300} y={180} s={1.2} />
        <Nube x={1250} y={140} />
      </Capa>
      <Capa p={0.35}>
        <path d="M0 640 L200 520 L330 600 L460 520 L560 640Z M1000 640 L1200 500 L1360 580 L1600 470 V640Z" fill="#9db3bc" />
      </Capa>
      <Capa p={0.55}>
        <defs>
          <linearGradient id="volcan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5d6b45" />
            <stop offset="1" stopColor="#3f4d30" />
          </linearGradient>
        </defs>
        <path d="M360 680 L700 280 Q760 230 820 280 L1180 680Z" fill="url(#volcan)" />
        <path d="M700 280 Q760 230 820 280 L790 330 L760 300 L730 340Z" fill="#8c8a78" />
        <Nube x={760} y={270} s={0.9} />
      </Capa>
      <Capa p={0.8}>
        <path d="M0 720 C300 640 600 640 900 690 C1200 740 1400 650 1600 670 V900H0Z" fill="#8aa05e" />
        {parches.map(([d, c]) => (
          <path key={d} d={d} fill={c} stroke="#6d7f45" strokeWidth="2" />
        ))}
      </Capa>
      <Capa p={1}>
        <ellipse cx="820" cy="850" rx="700" ry="80" fill="#4f8399" />
        <g className="brillo" stroke="#d9eef4" strokeWidth="4" strokeLinecap="round">
          <path d="M500 830 H600 M760 860 H900 M1040 838 H1120 M650 880 H720" />
        </g>
        <g stroke="#6d7f45" strokeWidth="5" strokeLinecap="round" className="totora">
          <path d="M140 860 L130 760 M160 860 L172 750 M180 860 L190 780 M1460 860 L1450 770 M1480 860 L1494 760" />
        </g>
        <g transform="translate(870 620) scale(0.85)">
          <g className="llama">
          <path d="M0 100 C0 40 40 30 110 34 C150 36 170 40 172 70 L170 100 L160 160 L148 160 L150 106 L120 108 L116 160 L104 160 L100 104 L54 104 L46 160 L34 160 L32 104 L22 106 L18 160 L6 160Z" fill="#f6eee4" />
          <path d="M148 52 L150 -40 C152 -64 184 -66 190 -46 L198 -30 L180 -24 L176 52Z" fill="#f6eee4" />
          <path d="M156 -56 L150 -84 L166 -62Z M174 -60 L176 -88 L186 -62Z" fill="#e4d6c4" />
          <circle cx="178" cy="-40" r="4" fill="#2e0b14" />
          <path d="M30 50 L160 50" stroke="#ec6a7d" strokeWidth="10" />
          </g>
        </g>
      </Capa>
    </>
  );
}

function Amazonas() {
  const copa = (y: number, r: number, color: string, k: number) =>
    Array.from({ length: 16 }, (_, i) => (
      <circle key={i} cx={i * 110 + ((k * 47) % 80)} cy={y + Math.sin(i * 1.7 + k) * 24} r={r + Math.cos(i * 2.3 + k) * 18} fill={color} />
    ));
  return (
    <>
      <Cielo id="cAma" de="#0d3324" a="#5e9a6e" />
      <Capa p={0.2}>
        {copa(420, 90, '#2f6e4a', 1)}
        <rect y="420" width="1600" height="480" fill="#2f6e4a" />
        <rect className="neblina" x="-200" y="440" width="2000" height="70" fill="#d9eadf" opacity="0.25" />
      </Capa>
      <Capa p={0.5}>
        <path d="M720 900 C760 800 640 740 760 660 C860 600 980 590 1000 540 L1040 540 C1030 610 900 640 840 700 C760 780 900 820 900 900Z" fill="#7fb3b0" />
        <path className="brillo" d="M800 780 L840 770 M880 650 L930 630" stroke="#e1f2ef" strokeWidth="4" strokeLinecap="round" />
        {copa(600, 80, '#1f5a3a', 2).slice(0, 6)}
        {copa(600, 80, '#1f5a3a', 2).slice(10)}
        <rect className="neblina" x="-300" y="600" width="2200" height="60" fill="#e7f2ea" opacity="0.2" style={{ animationDelay: '-6s' }} />
      </Capa>
      <Capa p={0.85}>
        {copa(830, 110, '#164a2f', 3)}
      </Capa>
      <Capa p={1}>
        {[160, 420, 1220, 1480].map((x, i) => (
          <path key={x} className="liana" d={`M${x} -10 C${x + 30} 120 ${x - 30} 240 ${x + 10} ${300 + i * 40}`} stroke="#123d27" strokeWidth="7" fill="none" />
        ))}
        <path d="M420 300 C620 270 800 290 1000 250" stroke="#3a2416" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M640 280 C660 240 700 240 700 270Z M880 268 C900 228 940 234 932 262Z" fill="#2f6e4a" />
        <g transform="translate(780 150)">
          <g className="tucan">
          <ellipse cx="0" cy="70" rx="46" ry="74" fill="#141414" />
          <path d="M-20 10 C-30 50 -10 80 22 70 C34 40 26 10 -20 10Z" fill="#f6e7a8" />
          <path d="M18 20 C80 0 150 22 170 50 C130 52 70 50 22 50Z" fill="#f08a2c" />
          <path d="M22 36 C80 40 130 48 170 50 C130 60 70 58 22 50Z" fill="#d9451f" />
          <path d="M150 34 C160 40 166 44 170 50 L150 50Z" fill="#141414" />
          <circle cx="8" cy="24" r="10" fill="#79c7e3" />
          <circle cx="8" cy="24" r="4" fill="#141414" />
          <path d="M-10 140 L-20 180 L10 150Z" fill="#141414" />
          <path d="M-6 132 L-2 152 M12 130 L16 150" stroke="#79c7e3" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      </Capa>
      <Particulas n={9} x0={80} x1={1500} y={-40} clase="hoja">
        <path d="M0 0 C14 -10 30 -6 34 8 C20 14 6 12 0 0Z" fill="#6aa564" />
      </Particulas>
    </>
  );
}

function Manabi() {
  const palma = (x: number, s: number) => (
    <g transform={`translate(${x} 740) scale(${s})`}>
      <path d="M0 0 C-10 -120 10 -240 40 -320" stroke="#6b4a2c" strokeWidth="18" fill="none" strokeLinecap="round" />
      <g transform="translate(40 -320)">
        <g className="palma">
        <path d="M0 0 C-60 -40 -130 -20 -170 30 C-110 0 -60 0 0 0Z" fill="#3f7a46" />
        <path d="M0 0 C60 -50 140 -30 180 20 C120 -6 60 -4 0 0Z" fill="#4d8a50" />
        <path d="M0 0 C-30 -70 -10 -120 30 -140 C10 -90 6 -50 0 0Z" fill="#35683c" />
        <path d="M0 0 C40 30 70 90 60 140 C40 90 20 50 0 0Z" fill="#3f7a46" />
        <path d="M0 0 C-50 20 -90 70 -90 120 C-60 70 -30 40 0 0Z" fill="#35683c" />
        </g>
      </g>
    </g>
  );
  return (
    <>
      <Cielo id="cMan" de="#f7b98a" a="#fff1e2" />
      <Capa p={0.15}>
        <circle className="late" cx="880" cy="470" r="150" fill="#ffc98f" opacity="0.4" />
        <circle cx="880" cy="470" r="104" fill="#ffb46b" />
      </Capa>
      <Capa p={0.4}>
        <rect y="540" width="1600" height="360" fill="#3c8aa8" />
        <path d="M0 540 H1600 V560 H0Z" fill="#2f7593" />
        <g className="ola" stroke="#cfeaf0" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M-100 600 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" />
          <path d="M-60 650 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" opacity="0.6" />
        </g>
      </Capa>
      <Capa p={0.7}>
        <path className="espuma" d="M0 700 C200 680 420 700 640 690 C900 680 1200 700 1600 686 V720 H0Z" fill="#f5fbfb" opacity="0.8" />
        <path d="M0 720 C400 690 900 710 1600 696 V900H0Z" fill="#f1d6a8" />
      </Capa>
      <Capa p={1}>
        {palma(90, 1.1)}
        {palma(1500, 0.95)}
        <g transform="translate(900 770) scale(0.9)">
          <ellipse cx="0" cy="20" rx="170" ry="34" fill="#d9b678" opacity="0.6" />
          <ellipse cx="0" cy="0" rx="160" ry="38" fill="#ecd395" />
          <path d="M-80 0 C-84 -70 -60 -100 0 -100 C60 -100 84 -70 80 0 C40 12 -40 12 -80 0Z" fill="#f2dda4" />
          <path d="M-82 -14 C-40 -2 40 -2 82 -14 L80 4 C40 14 -40 14 -80 4Z" fill="#5a1424" />
          <g stroke="#cdb073" strokeWidth="2" fill="none">
            <path d="M-60 -40 C-20 -30 20 -30 60 -40 M-50 -70 C-20 -62 20 -62 50 -70 M-120 6 C-60 22 60 22 120 6 M-140 14 C-60 34 60 34 140 14" />
          </g>
        </g>
      </Capa>
      <g className="vuela vuela--lenta">
        <path d="M0 0 C20 -16 36 -16 50 0 C64 -16 80 -16 100 0 C80 -6 64 -2 50 8 C36 -2 20 -6 0 0Z" fill="#3b1d10" />
      </g>
    </>
  );
}

function Loja() {
  return (
    <>
      <Cielo id="cLoj" de="#a9bfe0" a="#f7e6df" />
      <Capa p={0.2}>
        <Nube x={420} y={200} />
        <Nube x={1300} y={260} s={0.8} />
      </Capa>
      <Capa p={0.4}>
        <path d="M0 620 C200 520 380 540 560 600 C760 520 980 480 1200 560 C1380 500 1500 520 1600 540 V900H0Z" fill="#8aa7a0" />
      </Capa>
      <Capa p={0.7}>
        <path d="M0 720 C260 640 520 660 760 710 C1000 650 1300 640 1600 700 V900H0Z" fill="#5f8a5a" />
        <g fill="#f3eef0">
          {[1160, 1200, 1240, 1290, 1330].map((x, i) => (
            <rect key={x} x={x} y={670 - (i % 2) * 14} width="34" height="30" />
          ))}
        </g>
        <g fill="#b2452f">
          {[1160, 1200, 1240, 1290, 1330].map((x, i) => (
            <path key={x} d={`M${x - 4} ${670 - (i % 2) * 14} L${x + 17} ${652 - (i % 2) * 14} L${x + 38} ${670 - (i % 2) * 14}Z`} />
          ))}
        </g>
      </Capa>
      <Capa p={1}>
        <path d="M0 800 C400 760 1000 790 1600 770 V900H0Z" fill="#3f6b3e" />
        <g transform="translate(780 560) rotate(-22)">
          <g className="guitarra">
          <defs>
            <linearGradient id="madera" x1="0" x2="1">
              <stop offset="0" stopColor="#c98a4b" />
              <stop offset="1" stopColor="#8a4f26" />
            </linearGradient>
          </defs>
          <rect x="-16" y="-430" width="32" height="300" rx="4" fill="#4a2a17" />
          <rect x="-26" y="-500" width="52" height="84" rx="10" fill="#3b1d10" />
          <path d="M0 -150 C70 -150 96 -110 86 -60 C80 -30 70 -20 80 10 C100 70 90 150 0 150 C-90 150 -100 70 -80 10 C-70 -20 -80 -30 -86 -60 C-96 -110 -70 -150 0 -150Z" fill="url(#madera)" />
          <circle cx="0" cy="-40" r="30" fill="#2e0b14" />
          <rect x="-34" y="70" width="68" height="14" rx="4" fill="#3b1d10" />
          <g stroke="#f3eef0" strokeWidth="1.5" opacity="0.8">
            <path d="M-10 -490 V76 M-4 -490 V76 M2 -490 V76 M8 -490 V76" />
          </g>
          </g>
        </g>
      </Capa>
      <Particulas n={7} x0={760} x1={1300} y={520} clase="nota">
        <g fill="#5a1424">
          <ellipse cx="0" cy="0" rx="12" ry="9" transform="rotate(-20)" />
          <rect x="9" y="-50" width="4" height="50" />
          <path d="M13 -50 C30 -40 34 -26 26 -14 C28 -26 22 -34 13 -36Z" />
        </g>
      </Particulas>
    </>
  );
}

function Galapagos() {
  return (
    <>
      <Cielo id="cGal" de="#9fd8e0" a="#eef6f2" />
      <Capa p={0.15}>
        <circle cx="1240" cy="260" r="70" fill="#fff3cf" />
        <Nube x={380} y={190} s={0.9} />
      </Capa>
      <Capa p={0.4}>
        <path d="M300 560 C360 470 460 470 520 520 C560 490 620 500 660 560Z M980 560 C1040 440 1180 430 1260 520 C1300 500 1360 520 1380 560Z" fill="#4a4a52" />
        <rect y="556" width="1600" height="344" fill="#2a92a3" />
        <g className="brillo" stroke="#c9eff1" strokeWidth="4" strokeLinecap="round">
          <path d="M200 620 H300 M620 660 H760 M1100 610 H1180 M900 720 H1000 M300 740 H380" />
        </g>
      </Capa>
      <Capa p={0.75}>
        <path d="M0 760 C200 700 360 720 520 760 C700 700 900 720 1100 770 C1300 720 1460 730 1600 760 V900H0Z" fill="#3a3a40" />
        <g transform="translate(240 720)" fill="#5c8a4a">
          <rect x="-10" y="-120" width="20" height="120" rx="8" />
          <ellipse cx="-30" cy="-140" rx="26" ry="38" transform="rotate(-25 -30 -140)" />
          <ellipse cx="26" cy="-170" rx="24" ry="36" transform="rotate(20 26 -170)" />
          <ellipse cx="-4" cy="-210" rx="22" ry="32" />
        </g>
      </Capa>
      <Capa p={1}>
        <path d="M0 850 C400 820 1100 830 1600 840 V900H0Z" fill="#2b2b30" />
        <g transform="translate(960 770) scale(0.8)">
          <path d="M-190 60 L-170 120 L-130 120 L-130 60Z M120 60 L130 120 L170 120 L160 50Z" fill="#6a6a52" />
          <path d="M-210 60 C-210 -80 -100 -150 0 -150 C110 -150 210 -80 210 60 Z" fill="#5b5a3f" />
          <g stroke="#3c3b28" strokeWidth="6" fill="none" strokeLinejoin="round">
            <path d="M-60 -110 L60 -110 L90 -40 L40 20 L-40 20 L-90 -40Z" />
            <path d="M-60 -110 L-130 -80 M60 -110 L130 -80 M-90 -40 L-180 -10 M90 -40 L180 -10 M-40 20 L-60 60 M40 20 L60 60" />
          </g>
          <path d="M-220 60 C-160 80 160 80 220 60 L220 72 C160 92 -160 92 -220 72Z" fill="#7a7a5e" />
          <g className="cabeza-tortuga">
            <path d="M190 20 C240 -10 270 -40 300 -40 C340 -40 350 0 320 14 C290 26 250 40 200 50Z" fill="#7d7b61" />
            <circle cx="314" cy="-18" r="5" fill="#141414" />
          </g>
        </g>
      </Capa>
    </>
  );
}

function Zaruma() {
  return (
    <>
      <Cielo id="cZar" de="#f2c766" a="#fbf0d4" />
      <Capa p={0.2}>
        <circle className="late" cx="1180" cy="300" r="140" fill="#fff1c4" opacity="0.5" />
      </Capa>
      <Capa p={0.4}>
        <path d="M0 560 C240 420 420 440 640 520 C860 400 1100 400 1300 500 C1420 460 1520 470 1600 490 V900H0Z" fill="#c89648" />
      </Capa>
      <Capa p={0.7}>
        <path d="M0 700 C300 600 600 560 900 600 C1200 640 1400 600 1600 640 V900H0Z" fill="#a06f2b" />
        <g transform="translate(700 400) scale(0.9)">
          {[0, 54, 108, 162, 230, 284].map((x, i) => (
            <g key={x} transform={`translate(${x} ${(i % 3) * 18 + 40})`}>
              <rect width="46" height="48" fill="#f6efe3" />
              <path d="M-6 0 L23 -24 L52 0Z" fill="#a5442e" />
              <rect x="16" y="20" width="14" height="28" fill="#7a3d22" />
            </g>
          ))}
          <g transform="translate(330 -30)">
            <rect width="60" height="120" fill="#f6efe3" />
            <rect x="10" y="-70" width="40" height="70" fill="#f6efe3" />
            <path d="M10 -70 L30 -110 L50 -70Z" fill="#5a1424" />
            <circle cx="30" cy="-40" r="9" fill="#d9a441" />
            <path d="M18 120 V84 A12 12 0 0 1 42 84 V120Z" fill="#7a3d22" />
          </g>
        </g>
      </Capa>
      <Capa p={1}>
        <path d="M0 800 C300 760 800 780 1600 760 V900H0Z" fill="#6e4a1c" />
        <g fill="#f7d36a" opacity="0.9">
          <ellipse cx="420" cy="820" rx="22" ry="10" />
          <ellipse cx="1180" cy="808" rx="18" ry="8" />
          <ellipse cx="780" cy="840" rx="14" ry="7" />
        </g>
      </Capa>
      <Particulas n={12} x0={100} x1={1500} y={420} clase="chispa">
        <path d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6Z" fill="#fff6c9" />
      </Particulas>
    </>
  );
}

function Vilcabamba() {
  return (
    <>
      <Cielo id="cVil" de="#cfe7d5" a="#fbf4e4" />
      <Capa p={0.15}>
        <circle cx="1220" cy="230" r="80" fill="#ffe6a8" />
        <Nube x={500} y={170} s={0.8} />
      </Capa>
      <Capa p={0.45}>
        <path d="M300 680 L540 330 L620 420 L720 290 L980 680Z" fill="#5c7f55" />
        <path d="M540 330 L580 390 L620 420 L720 290 L700 360 L640 470 L580 420Z" fill="#4a6b45" />
        <path d="M900 680 C1060 540 1260 520 1600 600 V680Z" fill="#7fa070" />
      </Capa>
      <Capa p={0.75}>
        <path d="M0 720 C300 660 700 650 1000 700 C1300 750 1450 690 1600 700 V900H0Z" fill="#93b77a" />
        <path d="M0 790 C300 760 500 800 800 780 C1100 760 1300 800 1600 780 V806 C1300 826 1100 786 800 806 C500 826 300 786 0 816Z" fill="#8fc0c6" />
      </Capa>
      <Capa p={1}>
        <path d="M0 850 C400 820 1000 840 1600 830 V900H0Z" fill="#5f8a4c" />
        {[120, 260, 1380, 1500].map((x) => (
          <g key={x} transform={`translate(${x} 840)`}>
            <rect x="-6" y="-120" width="12" height="120" fill="#5b3a22" />
            <circle cy="-140" r="50" fill="#4f7a43" />
            <circle cx="-30" cy="-110" r="34" fill="#5c8a4c" />
          </g>
        ))}
      </Capa>
      <Particulas n={6} x0={600} x1={1400} y={520} clase="mariposa">
        <g className="alas">
          <path d="M0 0 C-20 -24 -34 -6 -22 6 C-30 18 -12 22 0 4Z" fill="#ec6a7d" />
          <path d="M0 0 C20 -24 34 -6 22 6 C30 18 12 22 0 4Z" fill="#ec6a7d" />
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
