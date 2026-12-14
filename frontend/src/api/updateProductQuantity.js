import { fetchRequest } from "./request.js";

export const updateProductQuantity = async (token, productId, quantity) => {
    return fetchRequest("PATCH", `/basket/${productId}`, {"Authorization": `Bearer ${token}`}, {quantity});
}