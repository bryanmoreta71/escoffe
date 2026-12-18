import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { masIdiomas } from './data/contenido';
import { productos } from './data/productos';
import { textos, type Idioma } from './data/textos';
import { filtrarCafes, normalizar } from './services/cafes';
import { desplazamiento } from './components/movimiento';
import { siguiente } from './components/Lanzamientos';

beforeEach(() => localStorage.clear());

describe('filtrarCafes', () => {
  it('devuelve todo el catálogo con "todos"', () => {
    expect(filtrarCafes('todos')).toHaveLength(productos.length);
  });

  it('cada línea solo contiene productos de esa línea y juntas suman el total', () => {
    const lineas = ['region', 'casa', 'saborizado', 'nanolot', 'coldbrew', 'capsulas'] as const;
    for (const l of lineas) expect(filtrarCafes(l).every((c) => c.linea === l)).toBe(true);
    expect(lineas.reduce((n, l) => n + filtrarCafes(l).length, 0)).toBe(productos.length);
  });

  it('normalizar ignora mayúsculas y tildes', () => {
    expect(normalizar('  GALÁPAGOS ')).toBe('galapagos');
  });
});

describe('desplazamiento (parallax)', () => {
  it('es cero cuando el elemento está centrado en la pantalla', () => {
    expect(desplazamiento(300, 200, 800, 0.2)).toBeCloseTo(0);
  });

  it('mueve en sentido contrario al de la distancia y proporcional a la velocidad', () => {
    expect(desplazamiento(800, 200, 800, 0.1)).toBe(-50);
    expect(desplazamiento(-200, 200, 800, 0.1)).toBe(50);
  });
});

describe('carrusel de lanzamientos', () => {
  it('avanza una carta y vuelve al principio al llegar al final', () => {
    expect(siguiente(0, 300, 1500)).toBe(300);
    expect(siguiente(1400, 300, 1500)).toBe(1500);
    expect(siguiente(1500, 300, 1500)).toBe(0);
  });

  it('filtra por línea y cada carta enlaza a su ficha de la tienda', async () => {
    render(<App />);
    const seccion = document.getElementById('lanzamientos')!;
    const pista = seccion.querySelector<HTMLElement>('ul.vitrina__pista')!;
    expect(within(pista).getAllByRole('listitem')).toHaveLength(productos.length);
    expect(within(pista).getByRole('link', { name: /Comprar Galápagos/ })).toHaveAttribute('href', expect.stringContaining('escoffee.com/shop'));

    const boton = within(seccion).getByRole('button', { name: /Cold Brew/ });
    await userEvent.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(within(pista).getAllByRole('listitem')).toHaveLength(filtrarCafes('coldbrew').length);
  });

  it('pausar y reanudar cambia el estado del carrusel', () => {
    render(<App />);
    const vitrina = document.getElementById('lanzamientos')!;
    fireEvent.click(screen.getByRole('button', { name: 'Pausar el paso automático' }));
    expect(vitrina).toHaveAttribute('data-detenido', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Reanudar el paso automático' }));
    expect(screen.getByRole('button', { name: 'Pausar el paso automático' })).toBeInTheDocument();
  });
});

describe('App', () => {
  it('abre con el Cold Brew y muestra las secciones de la web original', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cold Brew');
    expect(screen.getByText('Supermaxi')).toBeInTheDocument();
    for (const t of ['Nuevos lanzamientos', 'Variedad de cafés', 'Las semillas del café', 'Contacto', 'Desarrollo sostenible']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
    for (const t of ['Club Nanolot', 'Política de devolución', 'Nuestras ubicaciones']) {
      expect(screen.getByRole('link', { name: t })).toBeInTheDocument();
    }
  });

  it('las barritas abren y cierran el menú completo', async () => {
    render(<App />);
    const barritas = screen.getByRole('button', { name: 'Abrir el menú' });
    expect(barritas).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(barritas);
    expect(screen.getByRole('button', { name: 'Cerrar el menú' })).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('menu-completo')).toHaveAttribute('data-abierto', 'true');
    await userEvent.keyboard('{Escape}');
    expect(barritas).toHaveAttribute('aria-expanded', 'false');
  });

  it('cambia todo el texto a inglés y lo recuerda', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { name: 'New releases' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('idioma')).toBe('en');
  });

  it('cada idioma del menú del mundo traduce la página al instante, sin salir de ella', async () => {
    render(<App />);
    for (const [codigo, nombre] of masIdiomas) {
      await userEvent.click(screen.getByRole('button', { name: textos[document.documentElement.lang as Idioma].nav.masIdiomas }));
      await userEvent.click(screen.getByRole('button', { name: nombre }));
      expect(document.documentElement.lang).toBe(codigo);
      expect(document.documentElement.dir).toBe(codigo === 'ar' ? 'rtl' : 'ltr');
      expect(screen.getByRole('heading', { name: textos[codigo].lanzamientos.titulo })).toBeInTheDocument();
      expect(localStorage.getItem('idioma')).toBe(codigo);
    }
  });

  it('ningún idioma deja un café sin descripción ni una región sin lugar', () => {
    const regiones = Object.keys(textos.es.lugares);
    for (const t of Object.values(textos)) {
      for (const p of productos) expect(t.notas[p.id], p.id).toBeTruthy();
      for (const r of regiones) expect(t.lugares[r], r).toBeTruthy();
    }
  });

  it('el buscador encuentra cafés por región sin importar las tildes', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    const dialogo = screen.getByRole('dialog');
    await userEvent.type(within(dialogo).getByRole('searchbox'), 'galapagos');
    expect(within(dialogo).getByRole('link', { name: /Galápagos/ })).toBeInTheDocument();
  });

  it('el botón de WhatsApp abre el chat con el mensaje', () => {
    render(<App />);
    const wa = screen.getByRole('link', { name: 'Escríbenos por WhatsApp' });
    expect(wa.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/593996233333\?text=Hola/);
  });

  it('los enlaces externos que abren pestaña nueva no filtran window.opener', () => {
    const { container } = render(<App />);
    for (const a of container.querySelectorAll('a[target="_blank"]')) {
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });
});
