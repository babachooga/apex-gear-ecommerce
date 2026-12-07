import { fetchRequest } from "./request.js";

export const loginUser = async (login, password) => {
  return await fetchRequest("POST", "/login", {"Content-Type":"application/json"}, { login, password });
};
