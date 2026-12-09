import { fetchRequest } from "./request.js";
import { schemas } from "../Schemas/index.js";

const queryStringSchema = new schemas.ObjectSchema().shape({
  page: new schemas.NumberSchema().defiend().moreThan(0).integer(),
  category: new schemas.NumberSchema().defiend().moreThan(0).integer(),
})

export const productsSanitizer = new schemas.ObjectSanitizer(queryStringSchema);

export async function requestProducts (queryString = "") {
  return fetchRequest("GET", `/products${queryString}`);
};
