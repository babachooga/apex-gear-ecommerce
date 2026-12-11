import { fetchRequest } from "./request.js";

export const addProduct = async (productId, token) => {
    return fetchRequest("POST", `/basket/${productId}`, {"Authorization": `Bearer $${token}`});
}