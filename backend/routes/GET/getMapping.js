import { Response } from "../../responces_for_client/Responces/Responce.js";
import { paginationSkip } from "../../pagination/pagination.js";
import { error } from "../../responces_for_client/Errors/error.js";
import * as get from "./getPoolFunc.js";
import { extractToken } from "../../utilits.js";
import { verifyJWT } from "../../JsonWebToken/jwt.js";

import { numberScheme } from "../schemes/generalSchemes.js";

const PRODUCTS_PER_PAGE = 20;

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
  const skip = paginationSkip(page, PRODUCTS_PER_PAGE);
  if (categoryId) {
    if (!numberScheme.isValidSync(categoryId)) {
      throw new error.ClientError(400, "invalid category id");
    }
    const query = await get.getProductsBycategory(categoryId, skip, PRODUCTS_PER_PAGE);
    return new Response(200, query);

  } else {
    const query = await get.getProducts(skip, PRODUCTS_PER_PAGE);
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
