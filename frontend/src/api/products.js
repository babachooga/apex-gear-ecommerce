import { fetchRequest } from "./request.js";

export const getProducts = async (queryString = "") => {
  return await fetchRequest("GET", `products${queryString}`);
};
