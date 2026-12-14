import { fetchRequest } from "./request.js";

export const addProduct = async (productId) => {
  return fetchRequest("GET", `/basket/${productId}`);
};
