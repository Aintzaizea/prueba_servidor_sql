# Documentación de la API

Documentación del servidor Express + PostgreSQL de `prueba_servidor`. La
documentación OpenAPI y las guías viven en `docs/`; la documentación JSDoc está
integrada directamente en el código fuente de `src/`.

## Archivos

| Archivo | Formato | Contenido |
| --- | --- | --- |
| [`openapi.yaml`](./openapi.yaml) | OpenAPI 3.0.3 | Contrato completo de la API: rutas, parámetros, cuerpos, respuestas, esquemas y ejemplos. |
| [`JSDOC.md`](./JSDOC.md) | JSDoc 3 | Guía e índice de la documentación JSDoc que está integrada en `src/`. |
| [`VERSIONING.md`](./VERSIONING.md) | Markdown | Política de versionado semántico, rangos de dependencias y changelog. |
| [`swagger-ui.html`](./swagger-ui.html) | HTML | Visor Swagger UI que carga `openapi.yaml` en el navegador. |

## Cómo visualizar Swagger

### Opción 1: desde la propia API (recomendada)

Arrancar el servidor:

```bash
npm start
# o en desarrollo
npm run dev
```

Con el servidor en marcha:

- **Swagger UI:** <http://localhost:3001/swagger-ui.html>
- **YAML:** <http://localhost:3001/openapi.yaml>
- **Alternativa bajo `/docs`:** <http://localhost:3001/docs/swagger-ui.html>

La API sirve la carpeta `docs/` en `/docs` y expone alias en la raíz para los
dos archivos principales. La documentación se monta antes del middleware
`helmet` para que Swagger UI pueda cargar sus recursos desde el CDN.

### Opción 2: servidor estático independiente

Si no se quiere arrancar la API:

```bash
npx serve docs
```

Abrir <http://localhost:3000/swagger-ui.html>. El visor carga `openapi.yaml`
desde el mismo directorio; por eso debe servirse por HTTP y no abrirse con
`file://`.

### Opción 3: Swagger Editor

Abrir <https://editor.swagger.io/> y pegar el contenido de `docs/openapi.yaml`.

### Opción 4: Extensión de VS Code

Instalar la extensión **OpenAPI (Swagger) Editor** y abrir
`docs/openapi.yaml` para ver la vista previa.

## Cómo generar la documentación JSDoc

Las anotaciones JSDoc están en los archivos de `src/`. Para generar el HTML:

```bash
npx jsdoc -r src -d docs/jsdoc-output
```

Abrir `docs/jsdoc-output/index.html`. Ver [`JSDOC.md`](./JSDOC.md) para el
índice de módulos y más detalles.

## Resumen de endpoints

| Método | Ruta | Descripción | Acceso | Éxito | Errores documentados |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/servicios` | Lista todos los servicios. | Público | `200` | `403`, `500` |
| `GET` | `/servicios/{id}` | Obtiene un servicio por ID. | Público | `200` | `403`, `404`, `500` |
| `POST` | `/servicios` | Crea un servicio. | Admin | `201` | `400`, `401`, `403`, `500` |
| `PUT` | `/servicios/{id}` | Actualiza un servicio. | Admin | `200` | `400`, `401`, `403`, `404`, `500` |
| `DELETE` | `/servicios/{id}` | Elimina un servicio. | Admin | `200` | `401`, `403`, `404`, `500` |
| `GET` | `/productos` | Lista todos los productos. | Público | `200` | `403`, `500` |
| `GET` | `/productos/{id}` | Obtiene un producto por ID. | Público | `200` | `403`, `404`, `500` |
| `POST` | `/productos` | Crea un producto. | Admin | `201` | `400`, `401`, `403`, `500` |
| `PUT` | `/productos/{id}` | Actualiza un producto. | Admin | `200` | `400`, `401`, `403`, `404`, `500` |
| `DELETE` | `/productos/{id}` | Elimina un producto. | Admin | `200` | `401`, `403`, `404`, `500` |
| `POST` | `/usuarios` | Registra un usuario y hashea su contraseña. | Público | `201` | `400`, `403`, `409`, `500` |
| `POST` | `/login` | Inicia sesión y deja las cookies de sesión. | Público | `200` | `400`, `401`, `403`, `500` |
| `POST` | `/crearToken` | **Temporal:** devuelve `accessToken` y `refreshToken` en el body. | Solo desarrollo | `200` | `400`, `401`, `403`, `404`, `500` |
| `POST` | `/newtoken` | Renueva el token de acceso y emite otro de refresco. | Cookie o body | `200` | `401`, `403`, `500` |
| `GET` | `/usuarios` | Lista todos los usuarios (sin contraseñas). | Admin | `200` | `401`, `403`, `500` |
| `GET` | `/profile/{id}` | Obtiene un usuario por ID (sin contraseña). | Propio o admin | `200` | `400`, `401`, `403`, `404`, `500` |

## Modelo de datos

El esquema está en [`scripts/schema.sql`](../scripts/schema.sql) y se puede
aplicar con `node scripts/init-db.js` o pegándolo en el SQL Editor de Supabase.
Coincide con las consultas de `src/basesdedatos/consultas.js`:

- Tabla `servicios`: `id`, `nombre`, `descripcion`.
- Tabla `productos`: `id`, `nombre`, `descripcion`.
- Tabla `users`: `id`, `name`, `email`, `password`, `role`, `created_at`.
  La API nunca devuelve la columna `password`; se almacena como hash bcrypt.
  Los usuarios antiguos con contraseña en texto plano se migran una vez con
  `npm run db:hash-passwords` (el script es idempotente).
- Producción: base de datos PostgreSQL de Supabase, vía `DATABASE_URL`.
- Desarrollo local: base `api-node-pg` en `127.0.0.1:5432`, vía `PG_USER` y `PG_PASSWORD`.

## Configuración relevante

| Variable | Uso |
| --- | --- |
| `PORT` | Puerto HTTP (por defecto `3001`). |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL (Supabase en producción). Tiene prioridad sobre las variables `PG_*`. |
| `PG_USER` | Usuario de PostgreSQL local (solo si no hay `DATABASE_URL`). |
| `PG_PASSWORD` | Contraseña de PostgreSQL local (solo si no hay `DATABASE_URL`). |
| `CORS_ORIGIN` | Orígenes permitidos, separados por comas. |
| `JWT_ACCESS_SECRET` | Secreto con el que se firma el token de acceso. Obligatorio. |
| `JWT_REFRESH_SECRET` | Secreto con el que se firma el token de refresco. Obligatorio y distinto del anterior. |
| `JWT_ACCESS_EXPIRES` | Caducidad del token de acceso (`15m` por defecto). |
| `JWT_REFRESH_EXPIRES` | Caducidad del token de refresco (`7d` por defecto). |
| `COOKIE_SAMESITE` | Política `SameSite` de las cookies: `lax`, `strict` o `none`. |
| `CREAR_TOKEN_ENABLED` | Activa la ruta temporal `POST /crearToken`. Debe ser `true` y no estar en producción. |
| `API_KEY` | Reservada; la API todavía no la utiliza. |

## Autenticación

- `POST /login` verifica la contraseña con **bcrypt** (`bcryptjs`) y responde
  con el usuario, además de dos cookies `httpOnly`:
  - `accessToken`: dura `JWT_ACCESS_EXPIRES` (15 minutos por defecto) y se envía
    a toda la API.
  - `refreshToken`: dura `JWT_REFRESH_EXPIRES` (7 días por defecto) y solo se
    envía a `/newtoken` (`Path=/newtoken`).
- Las rutas protegidas leen el token de la cookie o de
  `Authorization: Bearer <accessToken>`. El usuario se recarga de la base de
  datos en cada petición, por lo que un cambio de rol o un usuario eliminado
  surte efecto de inmediato.
- `POST /newtoken` valida el refresh token de la cookie `refreshToken` o de
  `body.refreshToken`, recarga el usuario y emite un nuevo par de tokens. Si
  falta, caducó o es inválido, responde `401`. Si el token llega por el body,
  los nuevos tokens también se devuelven en el JSON.
- `POST /crearToken` es una **ruta temporal de desarrollo**: valida email y
  contraseña y devuelve `accessToken` y `refreshToken` en el body, sin crear
  cookies. Solo funciona si `CREAR_TOKEN_ENABLED=true` y `NODE_ENV` no es
  `production`; en caso contrario responde `404`. Elimínala cuando termines las
  pruebas.
- Roles: `admin` (por defecto) y `user`. Solo `admin` puede listar usuarios,
  escribir servicios/productos y ver perfiles ajenos. Los usuarios nuevos se
  crean como `admin`; si necesitas degradar uno:
  ```sql
  UPDATE users SET role = 'user' WHERE email = 'usuario@ejemplo.com';
  ```
- En producción con frontend en otro dominio hay que usar `COOKIE_SAMESITE=none`
  y HTTPS; el middleware CORS ya envía `credentials: true`.

Ejemplo con curl:

```bash
# Tokens en el body (ruta temporal de desarrollo)
curl -X POST http://localhost:3001/crearToken \
  -H "Content-Type: application/json" \
  -d '{"email":"aintzane@ejemplo.com","password":"Password123"}'

# Flujo normal con cookies
curl -c cookies.txt -X POST http://localhost:3001/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aintzane@ejemplo.com","password":"Password123"}'

curl -b cookies.txt http://localhost:3001/usuarios
curl -b cookies.txt -c cookies.txt -X POST http://localhost:3001/newtoken
```

## Mantenimiento de la documentación

- Si cambia una ruta o un esquema, actualizar `docs/openapi.yaml` y reflejar el
  cambio en `docs/VERSIONING.md` según la regla SemVer correspondiente.
- Si cambia una función, sus parámetros o sus retornos, actualizar su bloque
  JSDoc en el archivo correspondiente de `src/`.
- `docs/JSDOC.md` es la guía e índice; no duplica las anotaciones para evitar
  que se desincronicen del código.
