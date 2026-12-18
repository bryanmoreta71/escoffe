// Fluido de la superficie del capuchino: velocidades en una rejilla gruesa (m×m) que se mantienen sin
// divergencia (remolinos reales) y un color fino (n×n) que viaja con ellas. Al revolver, la espuma se
// estira en hilos, se difumina y acaba mezclándose con la crema, como en una taza de verdad.

const AMORTIGUA = 0.972; // viscosidad: el remolino dura ~1,5 s tras soltar el palito
const ITERACIONES = 22; // pasos de la proyección de presión

export class Espuma {
  readonly n: number;
  readonly m: number;
  readonly color: Float32Array;
  private readonly s: number;
  private readonly previo: Float32Array;
  private readonly original: Float32Array;
  private readonly rapidez: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private vx2: Float32Array;
  private vy2: Float32Array;
  private readonly p: Float32Array;
  private readonly div: Float32Array;
  private readonly pared: Uint8Array;
  private readonly dentro: Int32Array;
  private readonly freno: Float32Array;
  private readonly mezcla = [0, 0, 0];
  removida = false;

  constructor(n = 360, m = 72) {
    this.n = n;
    this.m = m;
    this.s = n / m;
    this.color = new Float32Array(n * n * 3);
    this.previo = new Float32Array(n * n * 3);
    this.original = new Float32Array(n * n * 3);
    this.rapidez = new Float32Array(n * n);
    this.vx = new Float32Array(m * m);
    this.vy = new Float32Array(m * m);
    this.vx2 = new Float32Array(m * m);
    this.vy2 = new Float32Array(m * m);
    this.p = new Float32Array(m * m);
    this.div = new Float32Array(m * m);

    // celdas fuera del círculo de la taza: pared sólida
    this.pared = new Uint8Array(m * m);
    const cm = m / 2;
    for (let j = 0; j < m; j++)
      for (let i = 0; i < m; i++) if (Math.hypot(i + 0.5 - cm, j + 0.5 - cm) > cm - 0.5) this.pared[j * m + i] = 1;

    const lista: number[] = [];
    const c = n / 2;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (Math.hypot(x + 0.5 - c, y + 0.5 - c) <= c) lista.push(y * n + x);
    this.dentro = Int32Array.from(lista);
    // la porcelana frena el líquido suavemente (sin esto el borde sale dentado como la rejilla)
    this.freno = new Float32Array(lista.length);
    lista.forEach((idx, q) => {
      const x = idx % n;
      const y = (idx - x) / n;
      this.freno[q] = Math.min(1, Math.max(0, (c - Math.hypot(x + 0.5 - c, y + 0.5 - c)) / (this.s * 5)));
    });
  }

  /** Carga el dibujo inicial (RGBA de n×n) y calcula el color al que tiende la taza bien removida. */
  cargar(rgba: ArrayLike<number>) {
    for (let i = 0; i < this.n * this.n; i++)
      for (let k = 0; k < 3; k++) this.original[i * 3 + k] = rgba[i * 4 + k]!;
    const suma = [0, 0, 0];
    for (const i of this.dentro) for (let k = 0; k < 3; k++) suma[k]! += this.original[i * 3 + k]!;
    for (let k = 0; k < 3; k++) this.mezcla[k] = suma[k]! / this.dentro.length;
    this.reiniciar();
  }

  /** Vuelve al arte latte intacto y al líquido quieto. */
  reiniciar() {
    this.color.set(this.original);
    this.vx.fill(0);
    this.vy.fill(0);
    this.p.fill(0);
    this.removida = false;
  }

  /** El palito en (x, y), moviéndose (dx, dy) píxeles: arrastra el líquido que toca hacia su velocidad. */
  empujar(x: number, y: number, dx: number, dy: number, radio = 7) {
    const { m, s } = this;
    const gx = x / s - 0.5;
    const gy = y / s - 0.5;
    const gr = Math.max(0.8, radio / s);
    const alcance = Math.ceil(gr * 2);
    for (let j = Math.max(0, Math.floor(gy) - alcance); j <= Math.min(m - 1, Math.ceil(gy) + alcance); j++) {
      for (let i = Math.max(0, Math.floor(gx) - alcance); i <= Math.min(m - 1, Math.ceil(gx) + alcance); i++) {
        const k = j * m + i;
        if (this.pared[k]) continue;
        const w = Math.exp(-((i - gx) ** 2 + (j - gy) ** 2) / (gr * gr)) * 0.7;
        this.vx[k]! += (dx - this.vx[k]!) * w;
        this.vy[k]! += (dy - this.vy[k]!) * w;
      }
    }
    this.removida = true;
  }

  /** Un fotograma. Devuelve si el líquido sigue moviéndose. */
  paso(): boolean {
    const { m, s, n } = this;
    const { vx, vy, vx2, vy2, p, div, pared } = this;

    // 1. las velocidades se transportan a sí mismas (semi-lagrangiano) y pierden fuerza
    for (let j = 0; j < m; j++)
      for (let i = 0; i < m; i++) {
        const k = j * m + i;
        if (pared[k]) {
          vx2[k] = vy2[k] = 0;
          continue;
        }
        const bx = i - vx[k]! / s;
        const by = j - vy[k]! / s;
        vx2[k] = muestra(vx, m, bx, by) * AMORTIGUA;
        vy2[k] = muestra(vy, m, bx, by) * AMORTIGUA;
      }
    this.vx = vx2;
    this.vy = vy2;
    this.vx2 = vx;
    this.vy2 = vy;
    const u = this.vx;
    const v = this.vy;

    // 2. sin divergencia: lo que empuja el palito da la vuelta en remolinos en vez de comprimirse
    for (let j = 1; j < m - 1; j++)
      for (let i = 1; i < m - 1; i++) {
        const k = j * m + i;
        div[k] = -0.5 * (u[k + 1]! - u[k - 1]! + v[k + m]! - v[k - m]!);
      }
    for (let it = 0; it < ITERACIONES; it++)
      for (let j = 1; j < m - 1; j++)
        for (let i = 1; i < m - 1; i++) {
          const k = j * m + i;
          if (pared[k]) continue;
          p[k] = (div[k]! + p[k - 1]! + p[k + 1]! + p[k - m]! + p[k + m]!) / 4;
        }
    let maximo = 0;
    for (let j = 1; j < m - 1; j++)
      for (let i = 1; i < m - 1; i++) {
        const k = j * m + i;
        if (pared[k]) {
          u[k] = v[k] = 0;
          continue;
        }
        u[k]! -= 0.5 * (p[k + 1]! - p[k - 1]!);
        v[k]! -= 0.5 * (p[k + m]! - p[k - m]!);
        // junto a la porcelana el líquido solo puede deslizarse a lo largo de la pared
        const rx = i + 0.5 - m / 2;
        const ry = j + 0.5 - m / 2;
        const dist = Math.hypot(rx, ry);
        if (dist > m / 2 - 3) {
          const hacia = (u[k]! * rx + v[k]! * ry) / dist;
          if (hacia > 0) {
            u[k]! -= (hacia * rx) / dist;
            v[k]! -= (hacia * ry) / dist;
          }
        }
        const r = Math.abs(u[k]!) + Math.abs(v[k]!);
        if (r > maximo) maximo = r;
      }

    // 3. el color viaja con el líquido
    const { color, previo, rapidez, dentro, mezcla } = this;
    previo.set(color);
    const c = n / 2;
    const tope = (c - 1.5) ** 2;
    for (let q = 0; q < dentro.length; q++) {
      const idx = dentro[q]!;
      const x = idx % n;
      const y = (idx - x) / n;
      const gx = (x + 0.5) / s - 0.5;
      const gy = (y + 0.5) / s - 0.5;
      const freno = this.freno[q]!;
      const a = muestra(u, m, gx, gy) * freno;
      const b = muestra(v, m, gx, gy) * freno;
      const r = Math.abs(a) + Math.abs(b);
      rapidez[idx] = r;
      if (r < 0.015) continue;
      const sx = x - a;
      const sy = y - b;
      if ((sx - c) ** 2 + (sy - c) ** 2 > tope) continue; // junto a la porcelana el líquido no trae nada de fuera
      const o = idx * 3;
      const f = Math.min(0.025, r * 0.0018); // poco a poco, todo se vuelve color capuchino
      for (let k = 0; k < 3; k++) {
        const val = muestra3(previo, n, sx, sy, k);
        color[o + k] = val + (mezcla[k]! - val) * f;
      }
    }

    // 4. los hilos de espuma muy estirados se difuminan
    for (let q = 0; q < dentro.length; q++) {
      const idx = dentro[q]!;
      const r = rapidez[idx]!;
      if (r < 0.7) continue;
      const f = Math.min(0.1, r * 0.01);
      const o = idx * 3;
      for (let k = 0; k < 3; k++) {
        const prom = (color[o + k - 3]! + color[o + k + 3]! + color[o + k - n * 3]! + color[o + k + n * 3]!) / 4;
        color[o + k]! += (prom - color[o + k]!) * f;
      }
    }

    return maximo > 0.03;
  }

  /** Escribe el color en un RGBA (ImageData.data). */
  pintar(rgba: Uint8ClampedArray) {
    const { color } = this;
    for (let i = 0, j = 0; i < color.length; i += 3, j += 4) {
      rgba[j] = color[i]!;
      rgba[j + 1] = color[i + 1]!;
      rgba[j + 2] = color[i + 2]!;
      rgba[j + 3] = 255;
    }
  }
}

/** Interpolación bilineal en una rejilla m×m (los bordes se repiten). */
function muestra(g: Float32Array, m: number, x: number, y: number): number {
  x = x < 0 ? 0 : x > m - 1.001 ? m - 1.001 : x;
  y = y < 0 ? 0 : y > m - 1.001 ? m - 1.001 : y;
  const i = x | 0;
  const j = y | 0;
  const fx = x - i;
  const fy = y - j;
  const k = j * m + i;
  const a = g[k]! + (g[k + 1]! - g[k]!) * fx;
  const b = g[k + m]! + (g[k + m + 1]! - g[k + m]!) * fx;
  return a + (b - a) * fy;
}

/** Igual que `muestra`, para el canal `c` de un color RGB de n×n. */
function muestra3(g: Float32Array, n: number, x: number, y: number, c: number): number {
  x = x < 0 ? 0 : x > n - 1.001 ? n - 1.001 : x;
  y = y < 0 ? 0 : y > n - 1.001 ? n - 1.001 : y;
  const i = x | 0;
  const j = y | 0;
  const fx = x - i;
  const fy = y - j;
  const k = (j * n + i) * 3 + c;
  const r = n * 3;
  const a = g[k]! + (g[k + 3]! - g[k]!) * fx;
  const b = g[k + r]! + (g[k + r + 3]! - g[k + r]!) * fx;
  return a + (b - a) * fy;
}
