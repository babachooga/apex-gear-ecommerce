import { postgres } from "../../database/database.js";

export const adjustProductAmount = async (id_user, id_product, quantity) => {
    const sql = "UPDATE baskets SET quantity = $1 WHERE id_user = $2 AND id_product = $3;"
    const query = await postgres.query(sql, [quantity, id_user, id_product]);
    query.rows
};