// Superficie de un capuchino visto desde arriba, dibujada en un lienzo de n×n: crema caramelo con pecas,
// borde oscuro junto a la porcelana y un tulipán en capas, limpio y simétrico como el de un barista.
// Siempre sale igual (semilla fija).

function aleatorio(semilla: number) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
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
  p.moveTo(-w, y - h * 0.75);
  p.bezierCurveTo(-w * 1.04, y + h * 1.05, w * 1.04, y + h * 1.05, w, y - h * 0.75);
  p.quadraticCurveTo(w * 0.96, y - h * 0.86, w * 0.88, y - h * 0.8);
  p.bezierCurveTo(w * 0.84, y + h - t, -w * 0.84, y + h - t, -w * 0.88, y - h * 0.8);
  p.quadraticCurveTo(-w * 0.96, y - h * 0.86, -w, y - h * 0.75);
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

  // 2. el tulipán: simétrico y limpio, como lo sirve un barista con oficio
  const capa = document.createElement('canvas');
  capa.width = capa.height = n;
  const d = capa.getContext('2d')!;
  d.translate(c - 4 * k, c + 2 * k);
  d.rotate(-0.12);
  d.scale(k * 1.1, k * 1.1);

  const formas: Path2D[] = [];
  // gran banda en U que abraza el dibujo por abajo, con las puntas redondeadas
  const u = new Path2D();
  u.moveTo(-112, -18);
  u.bezierCurveTo(-118, 134, 118, 134, 112, -18);
  u.quadraticCurveTo(104, -36, 93, -24);
  u.bezierCurveTo(96, 96, -96, 96, -93, -24);
  u.quadraticCurveTo(-104, -36, -112, -18);
  u.closePath();
  formas.push(u);
  // tres alas, cada una más pequeña, encajadas una en el hueco de la otra
  const alas = [
    [34, 82, 44, 38],
    [4, 64, 38, 32],
    [-22, 47, 31, 26],
  ] as const;
  for (const [y, w, h, t] of alas) formas.push(ala(y, w, h, t));
  formas.push(corazon(0, -58, 1.95));

  desenfocar(d, 2.5); // borde algo más oscuro donde la leche empuja la crema
  d.strokeStyle = 'rgba(120,58,24,0.4)';
  d.lineWidth = 4;
  for (const f of formas) d.stroke(f);
  desenfocar(d, 0.9);
  g = d.createRadialGradient(0, 0, 0, 0, 0, 140);
  g.addColorStop(0, '#fffcf7');
  g.addColorStop(0.65, '#f8f0e4');
  g.addColorStop(1, '#eee0cc');
  d.fillStyle = g;
  for (const f of formas) d.fill(f);
  // el corte final: la jarra atraviesa el dibujo de arriba abajo y deja una línea fina de crema
  desenfocar(d, 0.8);
  d.strokeStyle = 'rgba(182,120,72,0.95)';
  d.lineCap = 'round';
  d.lineWidth = 2.6;
  d.beginPath();
  d.moveTo(0, -84);
  d.lineTo(0, 60);
  d.stroke();
  d.lineWidth = 1.8;
  d.beginPath();
  d.moveTo(0, 60);
  d.lineTo(0, 99);
  d.stroke();
  desenfocar(d, 0);
  d.setTransform(1, 0, 0, 1, 0, 0);
  const destino = d.getImageData(0, 0, n, n);
  ctx.drawImage(capa, 0, 0);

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
