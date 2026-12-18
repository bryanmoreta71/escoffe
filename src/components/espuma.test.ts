import { Espuma } from './espuma';

// Taza de 40×40: mitad izquierda blanca (espuma), mitad derecha oscura (crema).
function taza() {
  const n = 40;
  const e = new Espuma(n, 10);
  const rgba = new Uint8ClampedArray(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) rgba.fill(x < n / 2 ? 240 : 60, (y * n + x) * 4, (y * n + x) * 4 + 3);
  e.cargar(rgba);
  return e;
}
const rojo = (e: Espuma, x: number, y: number) => e.color[(y * e.n + x) * 3]!;

describe('espuma del capuchino', () => {
  it('quieta, no cambia nada', () => {
    const e = taza();
    expect(e.paso()).toBe(false);
    expect(rojo(e, 24, 20)).toBe(60);
  });

  it('el palito arrastra la espuma en la dirección en que se mueve', () => {
    const e = taza();
    for (let i = 0; i < 6; i++) {
      e.empujar(18, 20, 3, 0, 6);
      e.paso();
    }
    expect(rojo(e, 23, 20)).toBeGreaterThan(120); // la crema a la derecha se cubrió de espuma
    expect(e.removida).toBe(true);
  });

  it('se calma sola y reiniciar devuelve el dibujo intacto', () => {
    const e = taza();
    e.empujar(18, 20, 3, 0, 6);
    let fotogramas = 0;
    while (e.paso() && fotogramas < 600) fotogramas++;
    expect(fotogramas).toBeLessThan(600);
    e.reiniciar();
    expect(rojo(e, 23, 20)).toBe(60);
    expect(e.removida).toBe(false);
  });
});
