import type { ReactNode } from 'react';

// Baldosas geométricas sacadas de las etiquetas de los empaques EScoffee.
export type Patron = 'circulo' | 'anillo' | 'media' | 'puntos' | 'ondas' | 'cuartos';

const figuras: Record<Patron, ReactNode> = {
  circulo: (
    <>
      <rect width="100" height="100" fill="var(--granate)" />
      <circle cx="50" cy="50" r="38" fill="var(--rosa)" />
    </>
  ),
  anillo: (
    <>
      <rect width="100" height="100" fill="var(--vino)" />
      <circle cx="50" cy="50" r="40" fill="var(--blanco)" />
      <circle cx="50" cy="50" r="30" fill="var(--cereza)" />
      <circle cx="50" cy="50" r="16" fill="var(--cafe)" />
    </>
  ),
  media: (
    <>
      <rect width="100" height="100" fill="var(--rosa)" />
      <circle cx="50" cy="100" r="50" fill="var(--cereza)" />
      <circle cx="50" cy="100" r="26" fill="var(--vino)" />
    </>
  ),
  puntos: (
    <>
      <rect width="100" height="100" fill="var(--blanco)" />
      <circle cx="25" cy="25" r="21" fill="var(--cereza)" />
      <circle cx="75" cy="25" r="21" fill="var(--vino)" />
      <circle cx="25" cy="75" r="21" fill="var(--vino)" />
      <circle cx="75" cy="75" r="21" fill="var(--rosa)" />
    </>
  ),
  ondas: (
    <>
      <rect width="100" height="100" fill="var(--cereza)" />
      {[22, 50, 78].map((y) => (
        <path
          key={y}
          d={`M-5 ${y} q13.75 -12 27.5 0 t27.5 0 t27.5 0 t27.5 0`}
          fill="none"
          stroke="var(--vino)"
          strokeWidth="8"
        />
      ))}
    </>
  ),
  cuartos: (
    <>
      <rect width="100" height="100" fill="var(--blanco)" />
      <path d="M0 100 V0 A100 100 0 0 1 100 100 Z" fill="var(--cereza)" />
      <path d="M100 0 V46 A46 46 0 0 1 54 0 Z" fill="var(--rosa)" />
    </>
  ),
};

export function Baldosa({ patron, className }: { patron: Patron; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {figuras[patron]}
    </svg>
  );
}

const ciclo: Patron[] = ['anillo', 'ondas', 'puntos', 'media', 'circulo', 'cuartos'];

/** Franja de baldosas, como el borde superior de los empaques. */
export function Franja({ cantidad = 18 }: { cantidad?: number }) {
  return (
    <div className="franja" aria-hidden="true">
      {Array.from({ length: cantidad }, (_, i) => (
        <Baldosa key={i} patron={ciclo[i % ciclo.length]!} />
      ))}
    </div>
  );
}
