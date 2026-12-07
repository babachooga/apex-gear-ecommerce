import { fetchRequest } from "./request.js";

export const registerUser = async (login, password) => {
    return await fetchRequest("POST", "/registration", {"Content-Type":"application/json"}, { login, password});
};
