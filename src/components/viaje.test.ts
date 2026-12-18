import { colorGrano, etapaActual, mezclar, tramo } from './Viaje';
import { formatear } from './Contador';

describe('viaje del grano', () => {
  it('tramo recorta a 0 y 1 y es lineal entre medias', () => {
    expect(tramo(0.1, 0.2, 0.4)).toBe(0);
    expect(tramo(0.3, 0.2, 0.4)).toBeCloseTo(0.5);
    expect(tramo(0.9, 0.2, 0.4)).toBe(1);
  });

  it('mezclar da los extremos y el punto medio', () => {
    expect(mezclar('#000000', '#ffffff', 0)).toBe('#000000');
    expect(mezclar('#000000', '#ffffff', 1)).toBe('#ffffff');
    expect(mezclar('#000000', '#ffffff', 0.5)).toBe('#808080');
  });

  it('el grano pasa de verde a tostado oscuro', () => {
    expect(colorGrano(0)).toBe('#a7b57c');
    expect(colorGrano(1)).toBe('#3f2215');
  });

  it('la etapa activa sigue al scroll', () => {
    expect(etapaActual(0)).toBe(0);
    expect(etapaActual(0.25)).toBe(1);
    expect(etapaActual(0.6)).toBe(3);
    expect(etapaActual(1)).toBe(4);
  });

  it('formatea miles con punto', () => {
    expect(formatear(1000000)).toBe('1.000.000');
    expect(formatear(5)).toBe('5');
  });
});
