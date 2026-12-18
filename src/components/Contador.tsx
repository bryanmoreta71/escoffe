import { useEffect, useRef, useState } from 'react';

/** Número con separador de miles en punto, como se escribe en Ecuador. */
export function formatear(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Cuenta desde 0 hasta `hasta` cuando aparece en pantalla. */
export function Contador({ hasta, antes = '', despues = '' }: { hasta: number; antes?: string; despues?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [valor, setValor] = useState(hasta);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setValor(0);
    const obs = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      obs.disconnect();
      const inicio = performance.now();
      const paso = (t: number) => {
        const k = Math.min(1, (t - inicio) / 1800);
        setValor(hasta * (1 - Math.pow(1 - k, 4)));
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }, { threshold: 0.6 });
    obs.observe(el.current!);
    return () => obs.disconnect();
  }, [hasta]);

  return (
    <span ref={el}>
      <span className="solo-lector">{`${antes}${formatear(hasta)}${despues}`}</span>
      <span aria-hidden="true">
        {antes}
        {formatear(valor)}
        {despues}
      </span>
    </span>
  );
}
