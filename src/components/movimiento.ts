// Movimiento al hacer scroll: parallax, revelado de fotos, franja deslizante y paso activo.
// Todo se apaga con prefers-reduced-motion.

/** Píxeles que se desplaza un elemento según lo lejos que esté su centro del centro de la pantalla. */
export function desplazamiento(top: number, alto: number, altoPantalla: number, velocidad: number): number {
  const distancia = top + alto / 2 - altoPantalla / 2;
  return Math.round(distancia * velocidad * -1);
}

export function iniciarMovimiento(raiz: HTMLElement): () => void {
  if (!('IntersectionObserver' in window) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    raiz.querySelectorAll('.revela').forEach((el) => el.classList.add('visto'));
    return () => {};
  }

  const visto = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('visto');
          visto.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  raiz.querySelectorAll('.revela').forEach((el) => visto.observe(el));

  const moviles = [...raiz.querySelectorAll<HTMLElement>('[data-velocidad]')];
  const franjas = [...raiz.querySelectorAll<HTMLElement>('[data-franja]')];
  let pendiente = false;

  const pintar = () => {
    pendiente = false;
    const h = window.innerHeight;
    for (const el of moviles) {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200) continue;
      // las fotos enmarcadas tienen un 12 % de margen; no pasar de ahí para no enseñar el fondo
      const tope = el.classList.contains('foto__mueve') ? r.height * 0.11 : Infinity;
      const y = Math.max(-tope, Math.min(tope, desplazamiento(r.top, r.height, h, Number(el.dataset.velocidad))));
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    }
    for (const el of franjas) {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(${Math.round((r.top - h) * 0.6)}px, 0, 0)`;
    }
  };
  const alMover = () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(pintar);
    }
  };
  pintar();
  window.addEventListener('scroll', alMover, { passive: true });
  window.addEventListener('resize', alMover);

  return () => {
    visto.disconnect();
    window.removeEventListener('scroll', alMover);
    window.removeEventListener('resize', alMover);
  };
}
