// import { pool } from "../server.js";
// import { Response } from "../utilits.js";
// import { verifyJWT } from "../JsonWebToken/jwt.js";

// const increaseAmount = async (quantity, id_user, id_product) => {
//   const sql = "UPDATE baskets SET quantity = $1 WHERE id_user = $2 AND id_product = $3 RETURNING id_user, id_product, quantity;";
//   const query = await pool.query(sql, quantity, id_user, id_product);
//   return quantity.rows
// };

// export const patchRoutes = {
//     basket: async (req, body, url) =>{
//         return new Response({responce: "Not working for now"}, 200);
//     },
//     unknown: () => {
//         return new Response({}, 404);
//     }
// }