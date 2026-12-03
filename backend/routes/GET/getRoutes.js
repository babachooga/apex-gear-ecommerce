import { Response } from "../../responces_for_client/Responces/Responce.js"
import { paginationSkip } from "../../pagination/pagination.js";
import * as err from "../../responces_for_client/Errors/error.js"
import * as get from "../GET/getPoolFunc.js"
import { extractToken } from "../../utilits.js";
import { verifyJWT } from "../../JsonWebToken/jwt.js";

// PRODUCTS_PER_PAGE Константа которая отвечат за работу пагинации, а как отвечает за то, сколько товаров будет загружено у пользователя на странице. 
const PRODUCTS_PER_PAGE = 20;

//Получение товар делится на 3 части. 
// 1: Товары без категории. В этом случае клиент получает обычный список товаров. Фильтрация по категориям не рабоает.
// 2: Товары определенной категории. Клиент получает товары определенной категории, категория указывается в url querystring как: category=categoryId
// Примечания: В случае 1 и 2, пагинация работает.
// 3: Получения определенного товара с помощью id. Клиент получает один товар.
async function products (req, url, id){
  let query;
  // Важное примечание, сейчас нет никакой проверки на то что передается внутри искомык параметров page и categoryId.
  // Данные приходят в виде строчки не в зависимости от наполнения, "2" или  "abc". Но пользователь может передать и строку, например: "abc".
  const categoryId = url.searchParams.get("category");
  const page = url.searchParams.get("page") ?? 1;
  const skip = paginationSkip(page, PRODUCTS_PER_PAGE);

  if (id) {
    query = await get.getProduct(id);
  } else if (categoryId) {
    query = await get.getProductsBycategory(categoryId, skip, PRODUCTS_PER_PAGE);
  } else {
    query = await get.getProducts(skip, PRODUCTS_PER_PAGE);
  }

  return new Response(200, { ...query });
}
async function categories (req, url, id){
  const query = await get.getCategories();
  return new Response(200, query );
}
async function basket (req, url, id){
    const token = extractToken(req.headers.authorization)
    const userObject = verifyJWT(token, process.env.JWT_SECRET)
    if(!userObject){
      throw new err.ClientError(401, "No token, only authorized users can access their baskets");
    }
    const response = await get.getUserBasket(userObject.id);
    return new Response(200,response);
}
export const getRoutes = {
  products,
  categories,
  basket,
  unknown: () => {
    return new Response(404);
  },
};
