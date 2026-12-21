import { postgres } from "../../database/database.js";

export const loginUser = async (login) => {
  const sql = "SELECT * FROM users WHERE login = $1";
  const query = await postgres.query(sql, [login]);
  return query.rows[0];
};

export const registerUser = async (login, password) => {
  const sql = "INSERT INTO users (login, password) VALUES($1, $2) RETURNING id, login, role, birthday;";
  const query = await postgres.query(sql, [login, password]);
  return query.rows[0];
};

export const addProductToBasket = async (id_user, id_product) => {
  const sql = `
  INSERT INTO baskets (id_user, id_product)
  VALUES ($1, $2)
  ON CONFLICT (id_user, id_product)
  DO UPDATE SET quantity = baskets.quantity + 1
  RETURNING id_user, id_product, quantity;`;
  const query = await postgres.query(sql, [id_user, id_product]);
  return query.rows[0];
};

export const createOrder = async (id_user) => {
  const sql = "SELECT create_user_order($1);"
  const query = await postgres.query(sql, [id_user]);
  return query.rows[0]
};