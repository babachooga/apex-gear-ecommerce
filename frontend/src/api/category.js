import { fetchRequest } from "./request.js";

export const getCategories = async () => {
    return await fetchRequest("GET", "/categories");
}