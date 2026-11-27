import { postgres } from "../../database/database.js";

export const getProducts = async (offset, limit) => {
  const sqlProducts = "SELECT * FROM products OFFSET $1 LIMIT $2;";
  const sqlCount = "SELECT COUNT(*) FROM products;";

  const queryProducts = await postgres.query(sqlProducts, [offset, limit]);
  const queryCount = await postgres.query(sqlCount);

  return { ...queryCount.rows[0], products: queryProducts.rows };
};

export const getProductsBycategory = async (categoryId, offset, limit) => {
  const sqlProducts = "SELECT * FROM products WHERE id_category = $1 OFFSET $2 LIMIT $3;";
  const sqlCount = "SELECT COUNT(*) FROM products WHERE id_category = $1;";

  const queryProducts = await postgres.query(sqlProducts, [categoryId,offset,limit]);
  const queryCount = await postgres.query(sqlCount, [categoryId]);

  return { ...queryCount.rows[0], products: queryProducts.rows };
};

export const getProduct = async (id) => {
  const sql = "SELECT * FROM products WHERE id = $1;";
  const query = await postgres.query(sql, [id]);
  return { products: query.rows };
};

export const getCategories = async () => {
  const sql = "SELECT * FROM categories;";
  const query = await postgres.query(sql);
  return { categories: query.rows };
};

export const getUserBasket = async (usedId) => {
  const sql =
   `SELECT p.id, p.name,  p.brand, p.color, p.weight, p.price, c.category, b.quantity FROM baskets b
    JOIN products p ON b.id_product = p.id
    JOIN categories c ON c.id = p.id_category
    WHERE b.id_user = $1;`
  const query = await postgres.query(sql, [usedId]);
  return query.rows
};
// Начинаем делать get basket пользователь передает токен и получает свою коризну.
