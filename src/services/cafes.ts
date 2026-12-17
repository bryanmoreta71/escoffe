import { cafes, type Cafe, type Linea } from '../data/contenido';

export function filtrarCafes(linea: Linea | 'todos', lista: readonly Cafe[] = cafes): readonly Cafe[] {
  return linea === 'todos' ? lista : lista.filter((c) => c.linea === linea);
}
