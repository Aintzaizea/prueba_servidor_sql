# Documentación JSDoc

> **La documentación JSDoc está integrada en el código fuente.** Cada módulo de
> `src/` contiene sus propios bloques `/** ... */` con las etiquetas `@module`,
> `@function`, `@param`, `@returns`, `@throws`, `@typedef`, etc.
>
> Este archivo es la guía de la documentación y el índice de módulos. El código
> fuente es la fuente de verdad: si una firma cambia, se actualiza su bloque
> JSDoc en el mismo archivo.

`docs/JSDOC.md` ya no duplica las anotaciones para evitar que se desincronicen
del código.

## Generar la documentación HTML

JSDoc está instalado como dependencia de desarrollo. Desde la raíz del proyecto:

```powershell
npm run docs:jsdoc
```

El resultado se escribe en `docs/jsdoc-api/` (carpeta ignorada por Git). Abre
`docs/jsdoc-api/index.html` en el navegador para verlo. La configuración está
en [`jsdoc.json`](../jsdoc.json).

## Módulos documentados

| Módulo | Archivo | Qué documenta |
| --- | --- | --- |
| `app` | [`src/app.js`](../src/app.js) | Arranque de Express, orden de middleware (`cookie-parser` incluido), rutas de documentación y manejador de errores. |
| `config/pgConnect` | [`src/config/pgConnect.js`](../src/config/pgConnect.js) | Pool de PostgreSQL y función de comprobación de conexión. |
| `config/corsConfig` | [`src/config/corsConfig.js`](../src/config/corsConfig.js) | Lista blanca de orígenes, opciones de CORS (con `credentials`) y middleware. |
| `config/jwtConfig` | [`src/config/jwtConfig.js`](../src/config/jwtConfig.js) | Secretos y caducidades de los JWT, y opciones de las cookies de sesión. |
| `utils/password` | [`src/utils/password.js`](../src/utils/password.js) | `hashPassword`, `verifyPassword` y detección de hashes bcrypt. |
| `basesdedatos/consultas` | [`src/basesdedatos/consultas.js`](../src/basesdedatos/consultas.js) | Tipos y mapas de consultas SQL de servicios, productos y usuarios. |
| `models/servicioModels` | [`src/models/servicioModels.js`](../src/models/servicioModels.js) | Tipo `Servicio` y los cinco métodos de persistencia. |
| `models/productoModels` | [`src/models/productoModels.js`](../src/models/productoModels.js) | Tipo `Producto` y los cinco métodos de persistencia. |
| `controllers/controllerServicios` | [`src/controllers/controllerServicios.js`](../src/controllers/controllerServicios.js) | Los cinco handlers HTTP de servicios, sus parámetros y respuestas. |
| `controllers/controllerProductos` | [`src/controllers/controllerProductos.js`](../src/controllers/controllerProductos.js) | Los cinco handlers HTTP de productos, sus parámetros y respuestas. |
| `middlewares/validateInputs` | [`src/middlewares/validateInputs.js`](../src/middlewares/validateInputs.js) | Middleware que responde `400` con el resultado de `errores.mapped()`. |
| `middlewares/servicioValidators` | [`src/middlewares/servicioValidators.js`](../src/middlewares/servicioValidators.js) | Reglas y middlewares de validación del recurso servicios. |
| `middlewares/productoValidators` | [`src/middlewares/productoValidators.js`](../src/middlewares/productoValidators.js) | Reglas y middlewares de validación del recurso productos. |
| `middlewares/authMiddleware` | [`src/middlewares/authMiddleware.js`](../src/middlewares/authMiddleware.js) | `verificarToken`, `verificarRol` y `verificarPropietarioOAdmin`. |
| `routes/routeServicios` | [`src/routes/routeServicios.js`](../src/routes/routeServicios.js) | Router CRUD de `/servicios` (escrituras solo admin). |
| `routes/routeProductos` | [`src/routes/routeProductos.js`](../src/routes/routeProductos.js) | Router CRUD de `/productos` (escrituras solo admin). |
| `models/usuarioModels` | [`src/models/usuarioModels.js`](../src/models/usuarioModels.js) | Tipo `Usuario`, login por email y actualización de contraseñas. |
| `controllers/controllerUsuarios` | [`src/controllers/controllerUsuarios.js`](../src/controllers/controllerUsuarios.js) | Handlers de registro, login, `/crearToken`, `/newtoken`, perfil y listado. |
| `routes/routeUsuarios` | [`src/routes/routeUsuarios.js`](../src/routes/routeUsuarios.js) | Router de `/usuarios`, `/login`, `/crearToken`, `/newtoken` y `/profile`. |
| `scripts/hash-passwords` | [`scripts/hash-passwords.js`](../scripts/hash-passwords.js) | Migración idempotente de contraseñas en texto plano a bcrypt. |

## Tipos documentados

- `Servicio`: `id`, `nombre`, `descripcion` (definido en `servicioModels.js`).
- `Producto`: `id`, `nombre`, `descripcion` (definido en `productoModels.js`).
- `Usuario`: `id`, `name`, `email`, `role`, `created_at` (sin `password`).
- `ServiciosQueries`, `ProductosQueries` y `UsuariosQueries`: mapas de consultas
  SQL.
- `ErrorResponse` y las respuestas de éxito están especificadas en
  [`openapi.yaml`](./openapi.yaml).

## Ejemplo de anotación en el código

Así está documentado, por ejemplo, `encontrarServiciosPorId`:

```js
/**
 * Busca un servicio por su identificador.
 * @async
 * @function encontrarServiciosPorId
 * @memberof servicioModels
 * @param {number|string} id - Identificador del servicio.
 * @returns {Promise<Servicio|undefined>} El servicio o `undefined` si no existe.
 * @throws {Error} Si falla la consulta o el `id` no es válido para PostgreSQL.
 */
async encontrarServiciosPorId(id) 
```

Los parámetros de Express se documentan como `{Object}` para que el generador
de JSDoc estándar pueda procesarlos sin plugins adicionales. Los detalles de
`req` y `resp` se explican en la descripción de cada handler.

## Generar la documentación HTML

Desde la raíz del proyecto:

```bash
npx jsdoc -r src -d docs/jsdoc-output
```

Abrir `docs/jsdoc-output/index.html`. El comando es recursivo (`-r`), recorre
todo `src/` y no modifica ningún archivo de código.

## Generar solo un módulo

```bash
npx jsdoc src/models/servicioModels.js -d docs/jsdoc-output
```

## Relación con OpenAPI

- **OpenAPI** (`docs/openapi.yaml`) describe el contrato HTTP público.
- **JSDoc** (en `src/`) describe la implementación interna: módulos, funciones,
  parámetros y tipos.

Ambos deben mantenerse alineados: un cambio en un endpoint implica actualizar
el controlador, su JSDoc, el router y `docs/openapi.yaml`.
