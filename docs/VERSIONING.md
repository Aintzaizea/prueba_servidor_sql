# Versionado semántico

Este proyecto sigue [Semantic Versioning 2.0.0](https://semver.org/lang/es/)
para la aplicación y para la API documentada en `docs/openapi.yaml`.

## Versión actual

| Elemento | Valor |
| --- | --- |
| Versión de la aplicación (`package.json`) | **2.0.0** |
| Versión de la API (`info.version` en OpenAPI) | **2.0.0** |
| Etiqueta de Git | No existe todavía (`git tag` está vacío) |
| Esquema de versión | `MAJOR.MINOR.PATCH` |

La versión de la API y la de `package.json` deben evolucionar juntas. El campo
`info.version` de `docs/openapi.yaml` es la fuente de verdad para los
consumidores de la API.

## Reglas de incremento

### MAJOR — cambios incompatibles

Se incrementa cuando un cliente existente puede dejar de funcionar:

- Eliminar o renombrar un endpoint (`/servicios`, `/productos`, etc.).
- Eliminar o cambiar el nombre de un campo de respuesta (`ok`, `servicio`,
  `producto`, `msg`, `id`, `nombre`, `descripcion`).
- Cambiar el tipo de un campo (por ejemplo, `id` de número a cadena).
- Hacer obligatorio un campo que antes era opcional.
- Cambiar el significado de un código de estado o de un mensaje de error
  documentado.
- Introducir autenticación obligatoria.
- Cambiar el formato general de las respuestas.

### MINOR — funcionalidad compatible

Se incrementa cuando se añade funcionalidad sin romper a los clientes:

- Añadir un endpoint nuevo.
- Añadir un campo opcional a las respuestas.
- Añadir un parámetro de consulta opcional (filtros, paginación, etc.).
- Añadir un método HTTP nuevo sobre un recurso existente.
- Añadir un recurso nuevo completo (por ejemplo, `/categorias`).

### PATCH — correcciones compatibles

Se incrementa cuando el contrato de la API no cambia:

- Corregir un error interno sin alterar la forma de las respuestas.
- Mejorar mensajes de log internos.
- Actualizar dependencias dentro del mismo rango semántico.
- Cambios de documentación, comentarios o formato del código.
- Correcciones de seguridad que no cambian el contrato.

## Pre-releases y metadatos

Se admite la sintaxis completa de SemVer:

- Pre-release: `1.1.0-beta.1`, `2.0.0-rc.1`.
- Metadatos de build: `1.0.0+20261201`.

Las versiones pre-release se ordenan antes de la versión estable correspondiente
y no deben desplegarse como versión de producción.

## Versionado de las rutas

Las rutas actuales **no incluyen versión en la URL** (`/servicios`,
`/productos`). La versión se comunica en la documentación OpenAPI. Si en el
futuro se necesita un cambio incompatible:

1. Mantener las rutas actuales mientras haya consumidores.
2. Publicar la nueva versión mayor, por ejemplo bajo `/v2`.
3. Documentar ambas versiones en `docs/openapi.yaml`.
4. Marcar la versión anterior como obsoleta (`deprecated: true`).

## Dependencias y rangos semánticos

`package.json` declara las dependencias con el operador caret (`^`), que
permite actualizaciones compatibles según SemVer:

| Dependencia | Rango declarado | Significado |
| --- | --- | --- |
| `bcryptjs` | `^3.0.3` | `>=3.0.3 <4.0.0` |
| `cookie-parser` | `^1.4.7` | `>=1.4.7 <2.0.0` |
| `cors` | `^2.8.6` | `>=2.8.6 <3.0.0` |
| `dotenv` | `^18.0.10` | `>=18.0.10 <19.0.0` |
| `express` | `^5.3.0` | `>=5.3.0 <6.0.0` |
| `express-validator` | `^7.3.2` | `>=7.3.2 <8.0.0` |
| `helmet` | `^8.3.0` | `>=8.3.0 <9.0.0` |
| `jsonwebtoken` | `^9.0.3` | `>=9.0.3 <10.0.0` |
| `pg` | `^8.23.1` | `>=8.23.1 <9.0.0` |

El proyecto usa módulos ES (`"type": "module"`). `package.json` declara el
rango de Node.js `>=22.0.0 <27.0.0` en el campo `engines`; Express 5 requiere
Node.js 18 o superior.

## Checklist de publicación

Al preparar una nueva versión:

1. Clasificar los cambios como MAJOR, MINOR o PATCH.
2. Actualizar `version` en `package.json`.
3. Actualizar `info.version` en `docs/openapi.yaml`.
4. Añadir la entrada correspondiente en el historial de cambios.
5. Actualizar `docs/JSDOC.md` si cambió algún módulo o firma.
6. Ejecutar las pruebas y comprobar los endpoints.
7. Crear el tag de Git con el prefijo `v`: `git tag v1.1.0`.
8. Publicar el tag: `git push origin v1.1.0`.

## Historial de cambios

### [2.0.0] - 2026-12-07

Autenticación y autorización con JWT en cookies.

- Contraseñas hasheadas con **bcryptjs** y verificación con `bcrypt.compare`
  en el login; regla de 8 a 72 caracteres.
- `POST /login` emite `accessToken` y `refreshToken` en cookies `httpOnly`.
  El token de acceso también se acepta como `Authorization: Bearer`.
- Nueva ruta `POST /newtoken` (renueva el acceso y emite otro refresco).
- Ruta temporal `POST /crearToken` (solo desarrollo, desactivada en producción)
  que devuelve los JWT en el body para probar con Postman o curl.
- Middlewares `verificarToken`, `verificarRol` y `verificarPropietarioOAdmin`;
  el usuario se recarga de la base de datos en cada petición.
- Las escrituras de servicios y productos, `GET /usuarios` y los perfiles
  ajenos requieren rol `admin`; las lecturas siguen siendo públicas.
- CORS con `credentials: true` y nuevas variables `JWT_*` y `COOKIE_SAMESITE`.
- Script idempotente `npm run db:hash-passwords` para migrar contraseñas en
  texto plano a bcrypt.
- **Cambio incompatible (MAJOR):** las peticiones de escritura de servicios y
  productos ahora requieren sesión de administrador.

### [1.0.0] - 2026-12-01

Primera versión documentada de la API.

- CRUD completo de servicios: `GET`, `POST`, `PUT` y `DELETE` sobre
  `/servicios` y `/servicios/:id`.
- CRUD completo de productos: `GET`, `POST`, `PUT` y `DELETE` sobre
  `/productos` y `/productos/:id`.
- Validación de `nombre` y `descripcion` en creación y actualización.
- Conexión a PostgreSQL mediante `pg` y consultas parametrizadas.
- Middleware de seguridad `helmet`.
- CORS con lista blanca configurable mediante `CORS_ORIGIN`.
- Documentación OpenAPI 3.0.3 (`docs/openapi.yaml`).
- Documentación JSDoc integrada en el código fuente de `src/`.
- Guía de generación e índice en `docs/JSDOC.md`.
- Documentación servida por la propia API en `/docs`, `/swagger-ui.html` y
  `/openapi.yaml`.
