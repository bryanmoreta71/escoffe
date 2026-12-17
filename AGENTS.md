# escoffe

> Generado por Vibecodear. Fuente de verdad: `.vibecodear/project.json`. No edites este archivo a mano:
> los cambios se hacen en la app y se vuelven a subir.

## Contexto

página web de una cafetería

## Objetivos

Renovar por completo la página web de esta cafetería

## Usuarios objetivo

Clientes y visitantes internautas

## Restricciones técnicas

_Sin definir todavía. Pregunta al dueño antes de suponer._

## Tipo y estado

- Tipo: Web
- Estado: Idea

## Stack tecnológico

- TypeScript en modo estricto
- Node.js 22 LTS con npm
- Frontend: React + Vite
- Tests: Vitest y Testing Library

## Arquitectura aprobada

- Separación por capas: rutas/UI → servicios (lógica) → acceso a datos.
- Contratos de API tipados y validados en el borde (Zod).
- Configuración solo por variables de entorno, documentadas en `.env.example`.
- Autenticación y autorización explícitas en cada endpoint (prevención de IDOR/BOLA).

Cualquier cambio a esta arquitectura requiere aprobación del dueño antes de implementarse.

## Plano del proyecto

Detalle completo en `.vibecodear/architecture.json`, `screens.json`, `requirements.json`, `tasks.json` y `security.json`.
Diagramas en `docs/ARCHITECTURE.md`.

### Componentes

**Frontend**

- **Web** (`cmp-2543f4f5`) — App / Frontend [React + TypeScript]. Interfaz web que usa el usuario en el navegador.

**Backend**

- **API** (`cmp-ec5dc8d1`) — API [Fastify + TypeScript]. Recibe las peticiones de la app y responde.
- **Lógica de negocio** (`cmp-03bb3882`) — Servicio. Reglas y procesos principales del sistema.
- **Autenticación** (`cmp-26d5be3c`) — Autenticación. Registro, inicio de sesión y permisos.

**Datos**

- **Base de datos** (`cmp-5dafe4b2`) — Base de datos [PostgreSQL]. Datos permanentes del servidor.

### Conexiones

- Web → API: peticiones HTTPS
- API → Lógica de negocio: casos de uso
- Lógica de negocio → Base de datos: lee y guarda
- API → Autenticación: verifica sesión
- Autenticación → Base de datos: usuarios

### Pantallas

**Iniciar sesión** (`scr-d31efa55`) — Entrada a la app.
- Título «Bienvenido»
- Campo de texto «Correo»: datos: email
- Contraseña «Contraseña»: datos: contraseña
- Botón «Entrar»: Valida los datos e inicia sesión · abre «Inicio» · llama a «Autenticación» · datos: email y contraseña
- Enlace «Crear cuenta»: Abre el registro · abre «Registro»

**Registro** (`scr-0915043c`) — Crear una cuenta.
- Título «Crea tu cuenta»
- Campo de texto «Correo»: datos: email
- Contraseña «Contraseña»: datos: contraseña (mínimo 8 caracteres)
- Botón «Registrarme»: Crea la cuenta y entra · abre «Inicio» · llama a «Autenticación» · datos: email y contraseña

**Inicio** (`scr-1d0e9fca`) — Pantalla principal.
- Título «Inicio»
- Lista «Elementos principales»: Muestra el contenido principal · llama a «API»

### Requisitos

- RNF-001 [Importante] Rendimiento y fluidez — acepta si: Las pantallas principales cargan en menos de 2 segundos; Ninguna operación larga bloquea la interfaz

### Tareas (en este orden)

- T-001 Implementar Web
- T-002 Implementar API
- T-003 Implementar Lógica de negocio
- T-004 Implementar Base de datos
- T-005 Implementar Autenticación

### Controles de seguridad obligatorios

- [Crítica] SEC-01 Secretos fuera del código — estado del dueño: Sin empezar
- [Crítica] AUTH-01 Contraseñas con hash fuerte (Autenticación) — estado del dueño: Sin empezar
- [Crítica] ACC-01 Permiso comprobado en cada endpoint (API, Lógica de negocio) — estado del dueño: Sin empezar
- [Crítica] ACC-02 Cada usuario solo ve sus propios datos (IDOR/BOLA) (API, Lógica de negocio, Base de datos) — estado del dueño: Sin empezar
- [Crítica] DB-01 Consultas parametrizadas (Base de datos) — estado del dueño: Sin empezar
- [Alta] SEC-02 Dependencias actualizadas y auditadas — estado del dueño: Sin empezar
- [Alta] SEC-03 Validar toda entrada externa (Web, API, Lógica de negocio, Autenticación) — estado del dueño: Sin empezar
- [Alta] SEC-05 Solo conexiones cifradas (HTTPS) (API, Lógica de negocio, Autenticación) — estado del dueño: Sin empezar
- [Alta] AUTH-02 Límite de intentos de inicio de sesión (Autenticación) — estado del dueño: Sin empezar
- [Alta] AUTH-03 Sesiones y tokens seguros (Web, Autenticación) — estado del dueño: Sin empezar
- [Alta] ACC-03 No devolver ni aceptar campos de más (API) — estado del dueño: Sin empezar
- [Alta] API-01 Límite de peticiones y de tamaño (API) — estado del dueño: Sin empezar
- [Alta] DB-02 Copias de seguridad y restauración probada (Base de datos) — estado del dueño: Sin empezar
- [Alta] DB-04 Cifrar los datos sensibles (Base de datos) — estado del dueño: Sin empezar
- [Alta] WEB-01 Protección contra XSS (Web) — estado del dueño: Sin empezar
- [Alta] WEB-02 Protección contra CSRF (Web, API) — estado del dueño: Sin empezar
- [Alta] WEB-03 Cookies seguras (Autenticación) — estado del dueño: Sin empezar
- [Media] SEC-04 Errores y logs sin datos sensibles — estado del dueño: Sin empezar
- [Media] AUTH-04 Recuperación de contraseña segura (Autenticación) — estado del dueño: Sin empezar
- [Media] API-02 CORS restringido y cabeceras de seguridad (API) — estado del dueño: Sin empezar
- [Media] LOG-01 Registro de eventos de seguridad (API, Lógica de negocio, Autenticación) — estado del dueño: Sin empezar
- [Media] DB-03 Mínimo privilegio en la base de datos (Base de datos) — estado del dueño: Sin empezar
- [Baja] API-03 Inventario y documentación de endpoints (API) — estado del dueño: Sin empezar

## Entorno

- El hook `.claude/hooks/session-start.sh` ejecuta `npm install` cuando cambian package.json o package-lock.json.

## Comandos

```bash
npm install
npm test
npm run build
```

## Reglas para el agente

- Lee este archivo y `.vibecodear/project.json` antes de modificar nada.
- Inspecciona el código existente antes de proponer cambios; no recrees funcionalidad que ya existe.
- No modifiques archivos fuera del alcance de la tarea asignada.
- No instales dependencias nuevas sin autorización; si hace falta una, explica por qué.
- No inventes funcionalidad terminada ni pantallas de relleno: si algo queda pendiente, dilo.
- No marques como superados tests que no ejecutaste.
- Pide aprobación antes de cambiar la arquitectura.

## Seguridad (obligatorio)

- Nunca escribas secretos (API keys, tokens, contraseñas) en el código, en commits ni en logs. Usa variables de entorno.
- `.env` debe estar en `.gitignore`; solo se versiona `.env.example` sin valores reales.
- Valida toda entrada externa (usuarios, archivos, red) y codifica la salida.
- Aplica mínimo privilegio en permisos, tokens y accesos a datos.
- Referencias: OWASP ASVS, OWASP Top 10 y OWASP API Security Top 10.
- Un control de seguridad solo cuenta como cumplido con evidencia (test o verificación), no porque el agente lo afirme.
- Informa cualquier hallazgo de seguridad aunque no sea parte de la tarea.

## Forma de trabajo

1. Analiza la especificación e identifica ambigüedades.
2. Trabaja tarea por tarea en el orden de `.vibecodear/tasks.json`.
3. Presenta un plan breve antes de escribir código.
4. Implementa por fases pequeñas y verificables; conserva lo que ya funciona.
5. Ejecuta los tests relevantes después de cada fase.
6. Documenta las decisiones de arquitectura.

## Informe al terminar cada tarea

- Funcionalidad completada
- Archivos creados y modificados
- Dependencias añadidas
- Tests ejecutados, superados y fallidos
- Problemas conocidos y hallazgos de seguridad
- Tareas pendientes y siguiente paso recomendado

## Protocolo de informe para Vibecodear (obligatorio)

El dueño sigue el avance desde la app Vibecodear, que lee `.vibecodear/status.json` de este repositorio.

1. Al terminar cada tarea, o si te bloqueas, actualiza `.vibecodear/status.json` siguiendo `.vibecodear/schemas/status.schema.json` y haz commit junto con el código.
2. `tasks[].id` es el código de `tasks.json` (por ejemplo T-001). Estados: TODO, IN_PROGRESS, DONE, BLOCKED, FAILED. Usa FAILED si sus tests fallan.
3. `components[]` lleva el estado de cada componente por su id. Si creas una pieza que no está en el plano, añádela con un id nuevo, `name`, `kind` y el motivo en `notes`: el dueño decide si la aprueba.
4. `security[]`: marca IMPLEMENTED solo con `evidence` (nombre del test o archivo que lo demuestra). Nunca marques un control como verificado: eso lo hace el dueño.
5. `tests`: solo números de una ejecución real, con el comando usado. No inventes resultados.
6. `issues[]`: cada fallo, riesgo o deuda técnica, con su severidad y el componente afectado.
7. `env[]`: nombres de las variables de entorno que el código necesita, nunca sus valores.
8. No edites AGENTS.md, CLAUDE.md ni los demás archivos de `.vibecodear/`: los genera la app y se sobrescriben en cada subida.
