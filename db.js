import PG from "pg";
import dotenv from "dotenv";

dotenv.config({ path: './dotenv.env' });

const { Pool } = PG;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT),
});

export default pool;