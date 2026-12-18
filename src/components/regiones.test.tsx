import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Regiones, regiones, rotar } from './Regiones';

describe('Vitrina de regiones', () => {
  it('rotar da la vuelta en ambos sentidos', () => {
    expect(rotar(7, 1)).toBe(0);
    expect(rotar(0, -1)).toBe(regiones.length - 1);
    expect(rotar(2, 1)).toBe(3);
  });

  it('muestra una región a la vez y cambia al elegir otra', () => {
    render(<Regiones img={(n) => `/img/${n}.webp`} />);
    expect(regiones).toHaveLength(8);
    expect(screen.getByRole('heading', { name: 'Ecuador' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Galápagos' }));
    expect(screen.getByRole('button', { name: 'Galápagos' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('heading', { name: 'Galápagos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Ecuador' })).not.toBeInTheDocument();
  });

  it('se puede pausar el paso automático', () => {
    render(<Regiones img={(n) => `/img/${n}.webp`} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pausar el paso automático' }));
    expect(screen.getByRole('button', { name: 'Reanudar el paso automático' })).toBeInTheDocument();
  });
});
