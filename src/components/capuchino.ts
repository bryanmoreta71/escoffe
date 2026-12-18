// Dibuja la superficie de un capuchino visto desde arriba en un lienzo de n×n: crema atigrada, halo de
// espuma junto a la porcelana y un corazón de leche en capas, con microespuma. Siempre igual (semilla fija).

function aleatorio(semilla: number) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Corazón de latte art: la curva clásica, algo más ancha arriba, con la punta del "pull-through". */
function corazon(cx: number, cy: number, sx: number, sy: number): Path2D {
  const p = new Path2D();
  for (let i = 0; i <= 160; i++) {
    const t = (i / 160) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const ancho = 1 + 0.06 * Math.max(0, y / 12); // lóbulos un poco más llenos, como al verter
    const px = cx + x * sx * ancho;
    const py = cy - y * sy;
    if (i === 0) p.moveTo(px, py);
    else p.lineTo(px, py);
  }
  p.closePath();
  return p;
}

function punto(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alfa: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${color},${alfa})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function dibujarCapuchino(ctx: CanvasRenderingContext2D, n: number) {
  const azar = aleatorio(2003);
  const c = n / 2;
  const R = n / 2;
  const k = n / 360;
  const desenfocar = (px: number) => {
    if ('filter' in ctx) ctx.filter = px > 0 ? `blur(${px * k}px)` : 'none';
  };
  const enTaza = () => {
    const a = azar() * Math.PI * 2;
    const r = Math.sqrt(azar()) * R * 0.97;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r] as const;
  };

  // crema: más clara en el centro, tostada hacia la porcelana
  let g = ctx.createRadialGradient(c * 0.95, c * 0.92, 0, c, c, R);
  g.addColorStop(0, '#ad6f42');
  g.addColorStop(0.5, '#935733');
  g.addColorStop(0.8, '#713e20');
  g.addColorStop(0.94, '#5b2d16');
  g.addColorStop(1, '#4a2312');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, n, n);

  // atigrado de la crema
  for (let i = 0; i < 1100; i++) {
    const [x, y] = enTaza();
    const r = (2 + azar() * 11) * k;
    if (azar() < 0.55) punto(ctx, x, y, r, '62,26,10', 0.05 + azar() * 0.1);
    else punto(ctx, x, y, r, '206,146,92', 0.04 + azar() * 0.08);
  }

  // halo de espuma donde el líquido toca la porcelana
  g = ctx.createRadialGradient(c, c, R * 0.8, c, c, R);
  g.addColorStop(0, 'rgba(238,218,192,0)');
  g.addColorStop(0.55, 'rgba(238,218,192,0.28)');
  g.addColorStop(0.84, 'rgba(244,228,206,0.72)');
  g.addColorStop(0.95, 'rgba(226,200,168,0.7)');
  g.addColorStop(1, 'rgba(170,120,80,0.6)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, n, n);
  for (let i = 0; i < 260; i++) {
    const a = azar() * Math.PI * 2;
    const r = R * (0.83 + azar() * 0.07);
    punto(ctx, c + Math.cos(a) * r, c + Math.sin(a) * r, (4 + azar() * 9) * k, azar() < 0.5 ? '120,70,38' : '250,238,220', 0.12 + azar() * 0.15);
  }

  // corazón
  const cy = c - 14 * k;
  const forma = corazon(c, cy, 6.9 * k, 7.4 * k);
  desenfocar(4);
  ctx.fillStyle = 'rgba(206,160,115,0.75)'; // borde cálido donde la leche se hunde en la crema
  ctx.save();
  ctx.translate(c, cy);
  ctx.scale(1.05, 1.05);
  ctx.translate(-c, -cy);
  ctx.fill(forma);
  ctx.restore();
  desenfocar(1);
  g = ctx.createRadialGradient(c - 10 * k, cy - 20 * k, 0, c, cy, 130 * k);
  g.addColorStop(0, '#fdf9f2');
  g.addColorStop(0.55, '#f6ecde');
  g.addColorStop(0.9, '#ead8c0');
  g.addColorStop(1, '#dcc2a2');
  ctx.fillStyle = g;
  ctx.fill(forma);

  // capas del vertido: anillos tenues de crema dentro del corazón
  desenfocar(2.2);
  for (const [esc, dy, alfa] of [
    [0.8, 12, 0.17],
    [0.62, 24, 0.14],
    [0.45, 34, 0.11],
  ] as const) {
    const capa = corazon(c, cy + dy * k, 6.9 * k * esc, 7.4 * k * esc);
    ctx.strokeStyle = `rgba(150,92,52,${alfa})`;
    ctx.lineWidth = 3 * k;
    ctx.stroke(capa);
  }
  // el corte final del vertido, de la muesca a la punta
  ctx.strokeStyle = 'rgba(146,88,50,0.2)';
  ctx.lineWidth = 2.2 * k;
  ctx.beginPath();
  ctx.moveTo(c, cy - 30 * k);
  ctx.quadraticCurveTo(c + 3 * k, cy + 50 * k, c, cy + 128 * k);
  ctx.stroke();
  desenfocar(0);

  // microespuma: burbujitas dentro del corazón y poros en la crema
  for (let i = 0; i < 5200; i++) {
    const [x, y] = enTaza();
    const leche = ctx.isPointInPath(forma, x, y);
    const r = (0.4 + azar() * 0.9) * k;
    ctx.fillStyle = leche
      ? azar() < 0.6
        ? 'rgba(255,255,255,0.35)'
        : 'rgba(170,128,92,0.12)'
      : azar() < 0.7
        ? 'rgba(40,16,6,0.16)'
        : 'rgba(220,170,120,0.14)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // unas pocas burbujas grandes cerca del borde
  for (let i = 0; i < 26; i++) {
    const a = azar() * Math.PI * 2;
    const rr = R * (0.72 + azar() * 0.2);
    const x = c + Math.cos(a) * rr;
    const y = c + Math.sin(a) * rr;
    const r = (1.4 + azar() * 2.4) * k;
    ctx.fillStyle = 'rgba(255,244,228,0.28)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,45,20,0.25)';
    ctx.lineWidth = 0.6 * k;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}
