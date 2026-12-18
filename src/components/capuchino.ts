// Superficie de un capuchino visto desde arriba, dibujada en un lienzo de n×n: crema caramelo con pecas,
// borde oscuro junto a la porcelana y un tulipán en capas (como el de un barista), con bordes irregulares
// gracias a una deformación con ruido. Siempre sale igual (semilla fija).

function aleatorio(semilla: number) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ruido suave (value noise) en [0, 1]. */
function ruido(semilla: number) {
  const h = (i: number, j: number) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + semilla * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const suave = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const fx = suave(x - i);
    const fy = suave(y - j);
    const a = h(i, j) + (h(i + 1, j) - h(i, j)) * fx;
    const b = h(i, j + 1) + (h(i + 1, j + 1) - h(i, j + 1)) * fx;
    return a + (b - a) * fy;
  };
}

function punto(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alfa: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${color},${alfa})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Media luna con las puntas hacia arriba: una "ala" del tulipán. */
function ala(y: number, w: number, h: number, t: number): Path2D {
  const p = new Path2D();
  p.moveTo(-w, y - h * 0.5);
  p.bezierCurveTo(-w * 1.02, y + h * 1.05, w * 1.02, y + h * 1.05, w, y - h * 0.5);
  p.bezierCurveTo(w * 0.98, y - h * 0.62, w * 0.86, y - h * 0.66, w * 0.8, y - h * 0.58);
  p.bezierCurveTo(w * 0.76, y + h - t, -w * 0.76, y + h - t, -w * 0.8, y - h * 0.58);
  p.bezierCurveTo(-w * 0.86, y - h * 0.66, -w * 0.98, y - h * 0.62, -w, y - h * 0.5);
  p.closePath();
  return p;
}

function corazon(cx: number, cy: number, s: number): Path2D {
  const p = new Path2D();
  for (let i = 0; i <= 80; i++) {
    const t = (i / 80) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    if (i === 0) p.moveTo(cx + x * s, cy - y * s);
    else p.lineTo(cx + x * s, cy - y * s);
  }
  p.closePath();
  return p;
}

export function dibujarCapuchino(ctx: CanvasRenderingContext2D, n: number) {
  const azar = aleatorio(2003);
  const c = n / 2;
  const R = n / 2;
  const k = n / 360;
  const desenfocar = (destino: CanvasRenderingContext2D, px: number) => {
    if ('filter' in destino) destino.filter = px > 0 ? `blur(${px * k}px)` : 'none';
  };
  const enTaza = (max = 0.98) => {
    const a = azar() * Math.PI * 2;
    const r = Math.sqrt(azar()) * R * max;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r] as const;
  };

  // 1. crema color caramelo, más clara donde cayó la leche y tostada hacia la porcelana
  let g = ctx.createRadialGradient(c - 4 * k, c - 2 * k, 0, c, c, R);
  g.addColorStop(0, '#d8aa78');
  g.addColorStop(0.42, '#c48b56');
  g.addColorStop(0.72, '#ad6e3b');
  g.addColorStop(0.9, '#93552a');
  g.addColorStop(1, '#6f3a1a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, n, n);
  for (let i = 0; i < 900; i++) {
    const [x, y] = enTaza();
    const r = (3 + azar() * 14) * k;
    if (azar() < 0.5) punto(ctx, x, y, r, '120,58,22', 0.05 + azar() * 0.09);
    else punto(ctx, x, y, r, '232,190,140', 0.05 + azar() * 0.09);
  }
  // borde: anillo oscuro y una línea clara de espuma pegada a la taza
  g = ctx.createRadialGradient(c, c, R * 0.84, c, c, R);
  g.addColorStop(0, 'rgba(100,48,18,0)');
  g.addColorStop(0.7, 'rgba(100,48,18,0.32)');
  g.addColorStop(0.9, 'rgba(120,60,26,0.25)');
  g.addColorStop(1, 'rgba(236,206,170,0.75)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, n, n);

  // 2. el tulipán, en una capa aparte para deformarlo luego
  const capa = document.createElement('canvas');
  capa.width = capa.height = n;
  const d = capa.getContext('2d')!;
  d.translate(c - 6 * k, c + 2 * k);
  d.rotate(-0.17);
  d.scale(k, k);

  const formas: Path2D[] = [];
  // gran banda en U que abraza el dibujo por abajo
  const u = new Path2D();
  u.moveTo(-128, -30);
  u.bezierCurveTo(-136, 176, 136, 176, 126, -36);
  u.bezierCurveTo(122, -50, 100, -50, 98, -32);
  u.bezierCurveTo(104, 122, -104, 126, -98, -26);
  u.bezierCurveTo(-100, -42, -122, -44, -128, -30);
  u.closePath();
  formas.push(u);
  // cuatro alas, cada una más pequeña y algo torcida: a mano nunca salen iguales
  const alas: [number, number, number, number, number, number][] = [
    [46, 92, 42, 35, 2, 0.02],
    [17, 75, 36, 30, -3, -0.03],
    [-10, 58, 30, 25, 2, 0.04],
    [-34, 42, 25, 21, -1, -0.02],
  ];
  for (const [y, w, h, t, dx, giro] of alas) {
    const m = new DOMMatrix().translate(dx, 0).rotate((giro * 180) / Math.PI);
    const p = new Path2D();
    p.addPath(ala(y, w, h, t), m);
    formas.push(p);
  }
  formas.push(corazon(1, -62, 1.85));

  desenfocar(d, 3.5); // bordes oscuros donde la leche empuja la crema
  d.strokeStyle = 'rgba(112,54,22,0.55)';
  d.lineWidth = 6;
  for (const f of formas) d.stroke(f);
  desenfocar(d, 1);
  g = d.createRadialGradient(0, 10, 0, 0, 10, 150);
  g.addColorStop(0, '#fdfaf4');
  g.addColorStop(0.6, '#f6ede0');
  g.addColorStop(1, '#ead9c2');
  d.fillStyle = g;
  for (const f of formas) d.fill(f);
  // ondas finas de crema que quedan en la leche al mover la jarra
  desenfocar(d, 1.2);
  d.strokeStyle = 'rgba(170,110,62,0.3)';
  d.lineWidth = 1.6;
  for (const [y, w, h, t, dx] of alas) {
    d.beginPath();
    d.moveTo(-w * 0.86 + dx, y - h * 0.3);
    d.bezierCurveTo(-w * 0.8 + dx, y + h * 0.9 - t * 0.3, w * 0.8 + dx, y + h * 0.9 - t * 0.3, w * 0.86 + dx, y - h * 0.3);
    d.stroke();
  }
  // el corte final: la jarra atraviesa todo de arriba abajo y deja una línea de crema
  desenfocar(d, 1.1);
  d.strokeStyle = 'rgba(176,112,64,0.95)';
  d.lineCap = 'round';
  for (const [ancho, y0, y1] of [
    [3.4, -96, 60],
    [2.6, 60, 118],
    [1.5, 118, 132],
  ] as const) {
    d.lineWidth = ancho;
    d.beginPath();
    d.moveTo(1 + y0 * 0.015, y0);
    d.quadraticCurveTo(3, (y0 + y1) / 2, 1 + y1 * 0.015, y1);
    d.stroke();
  }
  desenfocar(d, 0);

  // 3. deformación con ruido: nada de bordes perfectos
  const fuente = d.getImageData(0, 0, n, n);
  const destino = d.createImageData(n, n);
  const r1 = ruido(1);
  const r2 = ruido(2);
  const escala = 26 * k;
  const amplitud = 5.5 * k;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const nx = r1(x / escala, y / escala) * 0.7 + r1(x / (escala / 3), y / (escala / 3)) * 0.3 - 0.5;
      const ny = r2(x / escala, y / escala) * 0.7 + r2(x / (escala / 3), y / (escala / 3)) * 0.3 - 0.5;
      const sx = Math.min(n - 1.001, Math.max(0, x + nx * 2 * amplitud));
      const sy = Math.min(n - 1.001, Math.max(0, y + ny * 2 * amplitud));
      const i = sx | 0;
      const j = sy | 0;
      const fx = sx - i;
      const fy = sy - j;
      const o = (y * n + x) * 4;
      const q = (j * n + i) * 4;
      const r = n * 4;
      const f = fuente.data;
      for (let ch = 0; ch < 4; ch++) {
        const a = f[q + ch]! + (f[q + 4 + ch]! - f[q + ch]!) * fx;
        const b = f[q + r + ch]! + (f[q + r + 4 + ch]! - f[q + r + ch]!) * fx;
        destino.data[o + ch] = a + (b - a) * fy;
      }
    }
  d.setTransform(1, 0, 0, 1, 0, 0);
  d.putImageData(destino, 0, 0);
  desenfocar(ctx, 0.5);
  ctx.drawImage(capa, 0, 0);
  desenfocar(ctx, 0);

  // 4. pecas de la crema (no sobre la leche) y microespuma
  const alfa = destino.data;
  const leche = (x: number, y: number) => alfa[((Math.round(y) * n + Math.round(x)) * 4 + 3) | 0]! > 120;
  for (let i = 0; i < 4200; i++) {
    const [x, y] = enTaza(0.97);
    const sobreLeche = leche(x, y);
    const r = (0.35 + azar() * 0.9) * k;
    if (sobreLeche) ctx.fillStyle = azar() < 0.75 ? 'rgba(255,255,255,0.4)' : 'rgba(180,135,95,0.12)';
    else ctx.fillStyle = azar() < 0.75 ? `rgba(88,40,14,${0.25 + azar() * 0.35})` : 'rgba(240,205,160,0.25)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // burbujas sueltas junto al borde
  for (let i = 0; i < 18; i++) {
    const a = azar() * Math.PI * 2;
    const rr = R * (0.8 + azar() * 0.14);
    const x = c + Math.cos(a) * rr;
    const y = c + Math.sin(a) * rr;
    const r = (1.2 + azar() * 1.8) * k;
    ctx.fillStyle = 'rgba(250,230,200,0.3)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
  }
}
