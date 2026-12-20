import { Response } from "../../responces_for_client/Responces/Responce.js";
import { paginationSkip } from "../../pagination/pagination.js";
import { error } from "../../responces_for_client/Errors/error.js";
import * as get from "./getPoolFunc.js";
import { extractToken } from "../../utilits.js";
import { verifyJWT } from "../../JsonWebToken/jwt.js";
import { parseQuery } from "../../utilits.js";

import { numberScheme } from "../schemes/generalSchemes.js";
import { productsSchema } from "../schemes/getSchemes.js";

const limit = 20;

async function products2(req, url, id) {
  const queryObject = parseQuery(url.search);
  const { page = 1, ...rest } = productsSchema.validateSync(queryObject, {
    stripUnknown: true,
  });

  const offset = paginationSkip(Number(page), limit);
  const result = await get.getProducts2({ ...rest }, { offset, limit });

  return new Response(200, result);
}
async function products(req, url, id) {
  const categoryId = Number(url.searchParams.get("category"));
  const page = Number(url.searchParams.get("page"));

  if (id) {
    const num = +id;
    if (!numberScheme.isValidSync(num)) {
      throw new error.ClientError(400, "invalid product id");
    }
    const query = await get.getProduct(num);
    return new Response(200, query);
  }
  if (!numberScheme.isValidSync(page)) {
    throw new error.ClientError(400, "invalid page value");
  }
  const skip = paginationSkip(page, limit);
  if (categoryId) {
    if (!numberScheme.isValidSync(categoryId)) {
      throw new error.ClientError(400, "invalid category id");
    }
    const query = await get.getProductsBycategory(categoryId, skip, limit);
    return new Response(200, query);
  } else {
    const query = await get.getProducts(skip, limit);
    return new Response(200, query);
  }
}
async function categories(req, url, id) {
  const query = await get.getCategories();
  return new Response(200, query);
}
async function basket(req, url, id) {
  const token = extractToken(req.headers.authorization);
  const userObject = verifyJWT(token, process.env.JWT_SECRET);
  if (!userObject) {
    throw new error.ClientError(
      401,
      "only authorized users can access their baskets",
    );
  }
  const response = await get.getUserBasket(userObject.id);
  return new Response(200, response);
}
export const getRoutes = {
  products,
  categories,
  basket,
  unknown: () => {
    return new Response(404);
  },
};
