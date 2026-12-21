import { fetchRequest } from "./request.js";

export const placeOrder = (token) => {
  return fetchRequest("POST", "/order", { Authorization: `Bearer ${token}` });
};
