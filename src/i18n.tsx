import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { textos, type Idioma, type Textos } from './data/textos';

// Idioma de la página: español por defecto, inglés si el visitante lo elige (se recuerda).

const Contexto = createContext<{ idioma: Idioma; t: Textos; cambiar: (i: Idioma) => void }>({
  idioma: 'es',
  t: textos.es,
  cambiar: () => {},
});

function inicial(): Idioma {
  try {
    const guardado = localStorage.getItem('idioma');
    if (guardado === 'es' || guardado === 'en') return guardado;
  } catch {
    // Sin acceso a localStorage (modo privado estricto): español.
  }
  return 'es';
}

export function ProveedorIdioma({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(inicial);
  const t = textos[idioma];

  useEffect(() => {
    document.documentElement.lang = idioma;
    document.title = t.meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.descripcion);
  }, [idioma, t]);

  const cambiar = (i: Idioma) => {
    setIdioma(i);
    try {
      localStorage.setItem('idioma', i);
    } catch {
      // Ver arriba.
    }
  };

  return <Contexto.Provider value={{ idioma, t, cambiar }}>{children}</Contexto.Provider>;
}

export const useIdioma = () => useContext(Contexto);
