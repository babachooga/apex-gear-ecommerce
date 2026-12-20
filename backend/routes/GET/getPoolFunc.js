import { object } from "yup";
import { postgres } from "../../database/database.js";

const mapping = {
  brand: (value) => `brand ILIKE $${value}`,
  name: (value) => `name ILIKE $${value}`,
  category: (value) => `category = $${value}`,
};

export const getProducts2 = async (params = {}, { offset, limit }) => {
  const entries = Object.entries(params);
  const properties = [];
  const values = [];
  for (let index = 0; index < entries.length; index += 1) {
    const [key, value] = entries[index];
    properties.push(mapping[key](index + 1));
    values.push(value);
  }
  const filterString = ` ${(properties.length > 0 ? "WHERE " : "") + properties.join(" AND ")}`;

  const sqlProducts = `SELECT * FROM products${filterString} OFFSET = $${properties.length + 1} LIMIT = $${properties.length + 2};`;
  const sqlCount = `SELECT COUNT(*) FROM products${filterString};`;

  const queryProducts = await postgres.query(sqlProducts, [...values, offset, limit]);
  const queryCount = await postgres.query(sqlCount, values);

  return {
    count: Number(queryCount.rows[0].count),
    limit,
    products: queryProducts.rows,
  };
};

export const getProducts = async (offset, limit) => {
  const sqlProducts = "SELECT * FROM products OFFSET $1 LIMIT $2;";
  const sqlCount = "SELECT COUNT(*) FROM products;";

  const queryProducts = await postgres.query(sqlProducts, [offset, limit]);
  const queryCount = await postgres.query(sqlCount);

  const count = Number(queryCount.rows[0].count);
  return { count, limit: limit, products: queryProducts.rows };
};

export const getProductsBycategory = async (categoryId, offset, limit) => {
  const sqlProducts =
    "SELECT * FROM products WHERE id_category = $1 OFFSET $2 LIMIT $3;";
  const sqlCount = "SELECT COUNT(*) FROM products WHERE id_category = $1;";

  const queryProducts = await postgres.query(sqlProducts, [
    categoryId,
    offset,
    limit,
  ]);
  const queryCount = await postgres.query(sqlCount, [categoryId]);

  const count = +queryCount.rows[0].count;
  return { count, limit: limit, products: queryProducts.rows };
};

export const getProduct = async (id) => {
  const sql = "SELECT * FROM products WHERE id = $1;";
  const query = await postgres.query(sql, [id]);
  return query.rows[0];
};

export const getCategories = async () => {
  const sql = "SELECT * FROM categories;";
  const query = await postgres.query(sql);
  return query.rows;
};

export const getUserBasket = async (userId) => {
  const sql = `SELECT p.id, p.name, p.brand, p.description, p.color, p.weight, p.price, c.category, b.quantity FROM baskets b
    JOIN products p ON b.id_product = p.id
    JOIN categories c ON c.id = p.id_category
    WHERE b.id_user = $1;`;
  const query = await postgres.query(sql, [userId]);
  return query.rows;
};
