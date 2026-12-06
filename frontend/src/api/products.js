import { fetchRequest } from "./request.js";
import { schemas } from "../Schemas/index.js";
import { buildQuery, parseQuery } from "../utilites.js"

const queryStringSchema = new schemas.ObjectSchema().shape({
  page: new schemas.NumberSchema().defiend().moreThan(0).integer(),
  category: new schemas.NumberSchema().defiend().moreThan(0).integer(),
}).objectSchema

const sanitizer = new schemas.ObjectSanitizer(queryStringSchema);

export const getProducts = (url) => {
  const object = parseQuery(url);
  const filteredObject = sanitizer.filterValid(object);
  const queryString = buildQuery(filteredObject)
  return requestProducts(queryString)
};

export async function requestProducts (queryString = "") {
  return fetchRequest("GET", `/products${queryString}`);
};
