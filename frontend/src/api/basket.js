import { fetchRequest } from "./request.js";

export const getBasket = async (token = "") => {
  return await fetchRequest("GET", "/basket", { Authorization: `Bearer ${token}` });
};
