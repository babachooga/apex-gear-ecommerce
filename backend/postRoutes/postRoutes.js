import { Responce } from "../utilits.js";
import { pool } from "../server.js";

const login = async (login, password) => {
  const sql = "SELECT * users WHERE password = $1 name = $2";
  const query = await pool.query(sql, [login, password]);
  return query.rows;
};
const registraiton = async (login, password) => {
  const sql = "INSERT INTO users (login password) VALUES($1, $2) RETURNING;";
  const query = await pool.query(sql, [login, password]);
  return query.rows;
};

export const postRoutes = {
  login: (req) => {},
  registraiton: (req) => {},
};
