import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Regiones, regiones, siguiente } from './Regiones';

describe('Vitrina de regiones', () => {
  it('avanza una carta y vuelve al principio al llegar al final', () => {
    expect(siguiente(0, 300, 1500)).toBe(300);
    expect(siguiente(1400, 300, 1500)).toBe(1500);
    expect(siguiente(1500, 300, 1500)).toBe(0);
  });

  it('muestra una carta por cada café de región con su enlace de compra', () => {
    render(<Regiones img={(n) => `/img/${n}.webp`} />);
    expect(regiones).toHaveLength(8);
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(8);
    expect(screen.getByRole('link', { name: /Comprar café Galápagos/ })).toBeInTheDocument();
  });

  it('pausar y reanudar cambia el estado del carrusel', () => {
    const { container } = render(<Regiones img={(n) => `/img/${n}.webp`} />);
    const vitrina = container.querySelector('.vitrina')!;
    fireEvent.click(screen.getByRole('button', { name: 'Pausar el paso automático' }));
    expect(vitrina).toHaveAttribute('data-detenido', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Reanudar el paso automático' }));
    expect(screen.getByRole('button', { name: 'Pausar el paso automático' })).toBeInTheDocument();
  });
});
