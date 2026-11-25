import pg from "pg";

export const postgres = new pg.Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: "localhost",
  port: +process.env.DB_PORT,
  database: process.env.DB_NAME,
});