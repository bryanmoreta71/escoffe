import { useEffect, useRef, useState } from 'react';
import { contacto } from '../data/contenido';
import { productos } from '../data/productos';
import { useIdioma } from '../i18n';
import { img } from '../img';
import { normalizar } from '../services/cafes';
import { useMenu } from './Cabecera';
import { Icono } from './Iconos';

// Busca en los cafés y las secciones de la página. Enter (o el último enlace) busca en la tienda.

export function Buscador({ alCerrar }: { alCerrar: () => void }) {
  const { idioma, t } = useIdioma();
  const menu = useMenu();
  const [q, setQ] = useState('');
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    campo.current?.focus();
    document.documentElement.classList.add('sin-scroll');
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    document.addEventListener('keydown', tecla);
    return () => {
      document.documentElement.classList.remove('sin-scroll');
      document.removeEventListener('keydown', tecla);
    };
  }, [alCerrar]);

  const n = normalizar(q);
  const cafes = n ? productos.filter((p) => normalizar(`${p.nombre} ${p.notas[idioma]}`).includes(n)).slice(0, 6) : [];
  const secciones = n
    ? menu.flatMap((m) => [m, ...(m.sub ?? [])]).filter((m, i, todas) => normalizar(m.texto).includes(n) && todas.findIndex((o) => o.texto === m.texto) === i)
    : [];
  const enTienda = contacto.busquedaTienda + encodeURIComponent(q.trim());

  return (
    <div className="buscador" role="dialog" aria-modal="true" aria-labelledby="buscador-titulo" onPointerDown={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="buscador__caja">
        <div className="buscador__cabeza">
          <h2 id="buscador-titulo" className="solo-lector">
            {t.buscador.titulo}
          </h2>
          <Icono nombre="lupa" />
          <input
            ref={campo}
            type="search"
            value={q}
            maxLength={80}
            placeholder={t.buscador.placeholder}
            aria-label={t.buscador.titulo}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && q.trim()) window.location.assign(enTienda);
            }}
          />
          <button type="button" className="icono-boton" aria-label={t.buscador.cerrar} onClick={alCerrar}>
            <Icono nombre="cerrar" />
          </button>
        </div>
        {n && (
          <div className="buscador__resultados" aria-live="polite">
            {cafes.length > 0 && (
              <section>
                <h3>{t.buscador.cafes}</h3>
                <ul>
                  {cafes.map((p) => (
                    <li key={p.id}>
                      <a href={p.url} className="resultado">
                        <img src={img(p.imagen)} alt="" width="48" height="48" />
                        <span>
                          <strong>{p.nombre}</strong>
                          <small>{p.notas[idioma]}</small>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {secciones.length > 0 && (
              <section>
                <h3>{t.buscador.secciones}</h3>
                <ul>
                  {secciones.map((s) => (
                    <li key={s.texto}>
                      <a href={s.href} className="resultado resultado--seccion" onClick={alCerrar}>
                        <strong>{s.texto}</strong>
                        <Icono nombre="flecha" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {cafes.length + secciones.length === 0 && <p className="buscador__vacio">{t.buscador.sinResultados}</p>}
            <a className="buscador__tienda" href={enTienda}>
              {t.buscador.enTienda}: «{q.trim()}»
              <Icono nombre="flecha" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
