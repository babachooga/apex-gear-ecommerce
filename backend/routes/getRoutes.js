import { postgres } from "../database/database.js";
import { Response } from "../utilits.js";
import { paginationSkip } from "../pagination/pagination.js";

const PRODUCTS_PER_PAGE = 10;

const getProducts = async (offset, limit) => {
  const sqlProducts = "SELECT * FROM products OFFSET $1 LIMIT $2;";
  const sqlCount = "SELECT COUNT(*) FROM products;";

  const queryProducts = await postgres.query(sqlProducts, [offset, limit]);
  const queryCount = await postgres.query(sqlCount);

  return { ...queryCount.rows[0], products: queryProducts.rows}
};
const getProductsBycategory = async (categoryId, offset, limit) => {
  const sqlProducts = "SELECT * FROM products WHERE id_category = $1 OFFSET $2 LIMIT $3;";
  const sqlCount = "SELECT COUNT(*) FROM products WHERE id_category = $1;"

  const queryProducts = await postgres.query(sqlProducts, [categoryId, offset, limit]);
  const queryCount = await postgres.query(sqlCount, [categoryId]);

  return {...queryCount.rows[0], products: queryProducts.rows};
};
const getProduct = async (id) => {
  const sql = "SELECT * FROM products WHERE id = $1;";
  const query = await postgres.query(sql, [id]);
  return { products: query.rows };
};
const getCategories = async () => {
  const sql = "SELECT * FROM categories;"
  const query = await postgres.query(sql)
  return { categories: query.rows }
}

export const getRoutes = {
  products: async (url, id) => {
    let query;
    const categoryId = url.searchParams.get("category")
    const page = url.searchParams.get("page") ?? 1; // Нужно добавить проверку на правильное число.
    const skip = paginationSkip(page, PRODUCTS_PER_PAGE);

    if (id) {
      query = await getProduct(id);
    }
    else if(categoryId){
      query = await getProductsBycategory(categoryId, skip, PRODUCTS_PER_PAGE);
    }
    else{
      query = await getProducts(skip, PRODUCTS_PER_PAGE);
    }

    return new Response({ ...query }, 200);
  },
  categories: async (url, id) => {
    const query = await getCategories()
    return new Response({...query}, 200);
  },
  unknown: () => {
    return new Response({}, 404);
  }
};
