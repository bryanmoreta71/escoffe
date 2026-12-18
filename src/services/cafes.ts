import { productos, type Linea, type Producto } from '../data/productos';

export function filtrarCafes(linea: Linea | 'todos', lista: readonly Producto[] = productos): readonly Producto[] {
  return linea === 'todos' ? lista : lista.filter((c) => c.linea === linea);
}

/** Busca en nombres y notas, sin distinguir mayúsculas ni tildes. */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
