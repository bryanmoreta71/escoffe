import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { contacto, masIdiomas } from '../data/contenido';
import { useIdioma } from '../i18n';
import { Buscador } from './Buscador';
import { Icono } from './Iconos';

/** Enlaces del menú, como los de escoffee.com; los que tienen sección aquí llevan a ella. */
export function useMenu() {
  const { t } = useIdioma();
  const n = t.nav;
  return [
    { texto: n.inicio, href: '#inicio' },
    {
      texto: n.escoffee,
      href: '#especialidad',
      sub: [
        { texto: n.origen, href: '#proceso' },
        { texto: n.guia, href: contacto.guias },
        { texto: n.productos, href: '#lanzamientos' },
      ],
    },
    { texto: n.educare, href: '#educare' },
    { texto: n.tienda, href: contacto.tienda },
    {
      texto: n.grupo,
      href: '#valores',
      sub: [
        { texto: n.sobre, href: '#especialidad' },
        { texto: n.equipo, href: '#equipo' },
        { texto: n.artesanos, href: '#valores' },
        { texto: n.responsabilidad, href: '#sostenible' },
      ],
    },
    { texto: n.contacto, href: '#contacto' },
  ];
}

function SelectorIdioma() {
  const { idioma, t, cambiar } = useIdioma();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!caja.current?.contains(e.target as Node)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('keydown', tecla);
    };
  }, [abierto]);

  return (
    <div className="idioma" ref={caja}>
      <div className="idioma__pastilla" role="group" aria-label={t.nav.idioma} data-activo={idioma}>
        <span className="idioma__marca" aria-hidden="true" />
        {(['es', 'en'] as const).map((i) => (
          <button key={i} type="button" lang={i} aria-pressed={idioma === i} onClick={() => cambiar(i)}>
            {i.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="icono-boton idioma__mundo"
        aria-label={t.nav.masIdiomas}
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        <Icono nombre="mundo" />
      </button>
      {abierto && (
        <div className="idioma__lista">
          <p>{t.nav.masIdiomas}</p>
          <ul>
            {masIdiomas.map(([codigo, nombre]) => (
              <li key={codigo}>
                <button
                  type="button"
                  lang={codigo}
                  aria-pressed={idioma === codigo}
                  onClick={() => {
                    cambiar(codigo);
                    setAbierto(false);
                  }}
                >
                  {nombre}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Cabecera() {
  const { t } = useIdioma();
  const menu = useMenu();
  const [abierto, setAbierto] = useState(false);
  const [buscando, setBuscando] = useState(false);
  const [solida, setSolida] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const medir = () => setSolida(window.scrollY > 40);
    medir();
    window.addEventListener('scroll', medir, { passive: true });
    return () => window.removeEventListener('scroll', medir);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('sin-scroll', abierto);
    if (!abierto) return;
    panel.current?.querySelector<HTMLElement>('a')?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <header className="cabecera" data-solida={solida || abierto}>
        <a href="#inicio" className="cabecera__logo" onClick={cerrar}>
          <img src="/img/logo-escoffee.png" alt="EScoffee" width="150" height="36" />
        </a>
        <nav className="cabecera__enlaces" aria-label={t.nav.menu}>
          {menu.slice(1).map((m) => (
            <a key={m.texto} href={m.href}>
              {m.texto}
            </a>
          ))}
        </nav>
        <div className="cabecera__acciones">
          <SelectorIdioma />
          <button type="button" className="icono-boton" aria-label={t.nav.buscar} onClick={() => setBuscando(true)}>
            <Icono nombre="lupa" />
          </button>
          <button
            ref={boton}
            type="button"
            className="barritas"
            aria-expanded={abierto}
            aria-controls="menu-completo"
            aria-label={abierto ? t.nav.cerrarMenu : t.nav.abrirMenu}
            onClick={() => setAbierto(!abierto)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="menu-completo" ref={panel} className="menu" data-abierto={abierto} inert={!abierto} aria-hidden={!abierto}>
        <nav className="menu__principal" aria-label={t.nav.menu}>
          <ol>
            {menu.map((m, i) => (
              <li key={m.texto} style={{ '--i': i } as CSSProperties}>
                <a href={m.href} onClick={cerrar}>
                  {m.texto}
                </a>
                {m.sub && (
                  <ul>
                    {m.sub.map((s) => (
                      <li key={s.texto}>
                        <a href={s.href} onClick={cerrar}>
                          {s.texto}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <aside className="menu__lado">
          <button
            type="button"
            className="menu__buscar"
            onClick={() => {
              cerrar();
              setBuscando(true);
            }}
          >
            <Icono nombre="lupa" />
            {t.buscador.placeholder}
          </button>
          <div className="menu__contacto">
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            <a href={contacto.celular.href}>{contacto.celular.texto}</a>
            <a href={contacto.telefono.href}>{contacto.telefono.texto}</a>
          </div>
          <div className="redes">
            <a href={contacto.instagram} rel="noopener noreferrer" aria-label="Instagram">
              <Icono nombre="instagram" />
            </a>
            <a href={contacto.facebook} rel="noopener noreferrer" aria-label="Facebook">
              <Icono nombre="facebook" />
            </a>
            <a href={`https://wa.me/${contacto.whatsapp}`} rel="noopener noreferrer" aria-label="WhatsApp">
              <Icono nombre="whatsapp" />
            </a>
          </div>
          <a className="boton boton--claro" href={contacto.tienda}>
            {t.nav.tiendaEnLinea}
          </a>
        </aside>
      </div>

      {buscando && <Buscador alCerrar={() => setBuscando(false)} />}
    </>
  );
}
