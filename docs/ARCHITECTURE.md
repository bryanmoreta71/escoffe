# Arquitectura — escoffe

> Generado por Vibecodear a partir del plano del proyecto. Datos completos en `.vibecodear/architecture.json`.

## Componentes

```mermaid
flowchart LR
  subgraph FRONTEND["Frontend"]
    c0(["Web<br/><small>App / Frontend</small>"])
  end
  subgraph BACKEND["Backend"]
    c1["API<br/><small>API</small>"]
    c2["Lógica de negocio<br/><small>Servicio</small>"]
    c4["Autenticación<br/><small>Autenticación</small>"]
  end
  subgraph DATA["Datos"]
    c3[("Base de datos<br/><small>Base de datos</small>")]
  end
  c0 -->|"peticiones HTTPS"| c1
  c1 -->|"casos de uso"| c2
  c2 -->|"lee y guarda"| c3
  c1 -->|"verifica sesión"| c4
  c4 -->|"usuarios"| c3
```

## Flujo de pantallas

Línea continua: navegación. Línea discontinua: llamada al backend.

```mermaid
flowchart TD
  s0["Iniciar sesión"]
  s1["Registro"]
  s2["Inicio"]
  c4["Autenticación"]
  c1["API"]
  s0 -->|"Entrar"| s2
  s0 -.->|"Entrar"| c4
  s0 -->|"Crear cuenta"| s1
  s1 -->|"Registrarme"| s2
  s1 -.->|"Registrarme"| c4
  s2 -.->|"Elementos principales"| c1
```

## Datos

```mermaid
erDiagram
  Usuario {
    id id
    texto email "sensible"
    texto password_hash "sensible"
    fecha creado
  }
```

## Decisiones de arquitectura

### ADR-001 — Arquitectura inicial

**Contexto:** Punto de partida generado por Vibecodear a partir de las necesidades elegidas.

**Decisión:** Web, API, Lógica de negocio, Base de datos, Autenticación

**Consecuencias:** Cualquier cambio de arquitectura se registra como una nueva decisión.
