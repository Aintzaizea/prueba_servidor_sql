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

| Método | Ruta | Descripción | Éxito | Errores documentados |
| --- | --- | --- | --- | --- |
| `GET` | `/servicios` | Lista todos los servicios. | `200` | `403`, `500` |
| `GET` | `/servicios/{id}` | Obtiene un servicio por ID. | `200` | `403`, `404`, `500` |
| `POST` | `/servicios` | Crea un servicio. | `201` | `400`, `403`, `500` |
| `PUT` | `/servicios/{id}` | Actualiza un servicio. | `200` | `400`, `403`, `404`, `500` |
| `DELETE` | `/servicios/{id}` | Elimina un servicio. | `200` | `403`, `404`, `500` |
| `GET` | `/productos` | Lista todos los productos. | `200` | `403`, `500` |
| `GET` | `/productos/{id}` | Obtiene un producto por ID. | `200` | `403`, `404`, `500` |
| `POST` | `/productos` | Crea un producto. | `201` | `400`, `403`, `500` |
| `PUT` | `/productos/{id}` | Actualiza un producto. | `200` | `400`, `403`, `404`, `500` |
| `DELETE` | `/productos/{id}` | Elimina un producto. | `200` | `403`, `404`, `500` |
| `POST` | `/usuarios` | Registra un usuario. | `201` | `400`, `403`, `409`, `500` |
| `POST` | `/new` | Alias de registro de usuario. | `201` | `400`, `403`, `409`, `500` |
| `GET` | `/usuarios` | Lista todos los usuarios (sin contraseñas). | `200` | `403`, `500` |

## Modelo de datos

El esquema está en [`scripts/schema.sql`](../scripts/schema.sql) y se puede
aplicar con `node scripts/init-db.js` o pegándolo en el SQL Editor de Supabase.
Coincide con las consultas de `src/basesdedatos/consultas.js`:

- Tabla `servicios`: `id`, `nombre`, `descripcion`.
- Tabla `productos`: `id`, `nombre`, `descripcion`.
- Tabla `users`: `id`, `name`, `email`, `password`, `role`, `created_at`.
  La API nunca devuelve la columna `password`; de momento se almacena en texto
  plano porque todavía no hay autenticación ni hash de contraseñas.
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
| `API_KEY` | Reservada; la API todavía no la utiliza. |

## Autenticación

No está implementada. El esquema OpenAPI no declara `security` porque el
servidor no valida ninguna credencial actualmente.

## Mantenimiento de la documentación

- Si cambia una ruta o un esquema, actualizar `docs/openapi.yaml` y reflejar el
  cambio en `docs/VERSIONING.md` según la regla SemVer correspondiente.
- Si cambia una función, sus parámetros o sus retornos, actualizar su bloque
  JSDoc en el archivo correspondiente de `src/`.
- `docs/JSDOC.md` es la guía e índice; no duplica las anotaciones para evitar
  que se desincronicen del código.
