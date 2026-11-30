import "dotenv/config";
import { Pool } from "pg";

export const pool = new Pool({
    user: process.env.PG_USER,
    host: "127.0.0.1",
    database: "api-node-pg",
    password: process.env.PG_PASSWORD,
    port: 5432 
});

// export const pgConnect = async () => {
//     const client = await pool.connect();
//     client.release();
// };

