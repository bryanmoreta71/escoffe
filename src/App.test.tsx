import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { cafes } from './data/contenido';
import { filtrarCafes } from './services/cafes';
import { desplazamiento } from './components/movimiento';

describe('filtrarCafes', () => {
  it('devuelve todos los cafés con "todos"', () => {
    expect(filtrarCafes('todos')).toHaveLength(13);
  });

  it('cada línea solo contiene cafés de esa línea y juntas suman el total', () => {
    const lineas = ['region', 'casa', 'saborizado'] as const;
    for (const l of lineas) expect(filtrarCafes(l).every((c) => c.linea === l)).toBe(true);
    expect(lineas.reduce((n, l) => n + filtrarCafes(l).length, 0)).toBe(cafes.length);
  });
});

describe('desplazamiento (parallax)', () => {
  it('es cero cuando el elemento está centrado en la pantalla', () => {
    expect(desplazamiento(300, 200, 800, 0.2)).toBeCloseTo(0);
  });

  it('mueve en sentido contrario al de la distancia y proporcional a la velocidad', () => {
    // centro a 500 px por debajo del centro de la pantalla
    expect(desplazamiento(800, 200, 800, 0.1)).toBe(-50);
    expect(desplazamiento(-200, 200, 800, 0.1)).toBe(50);
    expect(desplazamiento(800, 200, 800, -0.1)).toBe(50);
  });
});

describe('App', () => {
  it('muestra el titular y las secciones principales', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Café de altura');
    for (const t of ['Trece cafés, un mapa del Ecuador', 'Del cafetal a tu taza', 'Visítanos']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
  });

  it('filtra los cafés por línea al pulsar el filtro', async () => {
    render(<App />);
    const lista = screen.getByRole('heading', { name: 'Trece cafés, un mapa del Ecuador' }).closest('section')!.querySelector<HTMLElement>('ul.carrusel')!;
    expect(within(lista).getAllByRole('listitem')).toHaveLength(13);

    const boton = screen.getByRole('button', { name: /Blends de la casa/ });
    await userEvent.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(within(lista).getAllByRole('listitem')).toHaveLength(4);
  });

  it('abre y cierra el menú móvil indicando su estado', async () => {
    render(<App />);
    const menu = screen.getByRole('button', { name: 'Menú' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menu);
    expect(screen.getByRole('button', { name: 'Cerrar' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('los enlaces externos que abren pestaña nueva no filtran window.opener', () => {
    const { container } = render(<App />);
    for (const a of container.querySelectorAll('a[target="_blank"]')) {
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });
});
