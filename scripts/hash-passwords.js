/**
 * Script de migración de contraseñas en texto plano a hashes bcrypt.
 *
 * Uso:
 *   node scripts/hash-passwords.js
 *   npm run db:hash-passwords
 *
 * Es idempotente: los valores que ya son un hash bcrypt (`$2a$`, `$2b$` o
 * `$2y$`) se omiten, por lo que se puede ejecutar varias veces sin hashear dos
 * veces la misma contraseña.
 *
 * @module scripts/hash-passwords
 * @requires dotenv/config
 * @requires ../src/config/pgConnect
 * @requires ../src/models/usuarioModels
 * @requires ../src/utils/password
 */

import "dotenv/config";
import { pool } from "../src/config/pgConnect.js";
import { usuarioModels } from "../src/models/usuarioModels.js";
import { esHashBcrypt, hashPassword } from "../src/utils/password.js";

/**
 * Recorre la tabla `users` y reemplaza las contraseñas en texto plano por su
 * hash bcrypt.
 * @async
 * @function migrarPasswords
 * @returns {Promise<void>}
 */
const migrarPasswords = async () => {
    const usuarios = await usuarioModels.traerUsuariosConPassword();

    let migrados = 0;
    let omitidos = 0;

    for (const usuario of usuarios) {
        if (esHashBcrypt(usuario.password)) {
            omitidos += 1;
            continue;
        }

        const hash = await hashPassword(usuario.password);
        await usuarioModels.actualizarPassword(usuario.id, hash);

        migrados += 1;
        console.log(`Usuario ${usuario.id}: contraseña hasheada`);
    }

    console.log(
        `Migración completada: ${migrados} actualizadas, ${omitidos} ya estaban hasheadas.`
    );
};

migrarPasswords()
    .catch((error) => {
        console.error("Error al migrar las contraseñas:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });
