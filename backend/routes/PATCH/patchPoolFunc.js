import { postgres } from "../../database/database.js";

export const adjustProductAmount = async (id_user, id_product, quantity) => {
  const sql = "SELECT * FROM update_product_quantity($1, $2, $3);";
  const query = await postgres.query(sql, [id_user, id_product, quantity]);
  return query.rows[0];
};
