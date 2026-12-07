import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";

import { createCatalogCard } from "./catalogCard/catalogCard.js";
import { createListOfElements, buildQuery, parseQuery } from "../../utilites.js";
import { createPaginationNavigation } from "../../components/pagination/pagination.js";
import { catalogError } from "./catalogError.js";

import { schemas } from "../../Schemas/index.js";
import { requestProducts } from "../../api/products.js";

const queryStringSchema = new schemas.ObjectSchema().shape({
  page: new schemas.NumberSchema().defiend().moreThan(0).integer(),
  category: new schemas.NumberSchema().defiend().moreThan(0).integer(),
}).objectSchema;

const PAGINATION_BUTTONS = 5

const categoryQuery = (url) => {
  const sanitizer = new schemas.ObjectSanitizer(queryStringSchema);
  const queryObject = parseQuery(url);
  return sanitizer.filterValid(queryObject);
};

const createCatalogHash = (objectQuery) => {
  return `#catalog${buildQuery(objectQuery)}`;
};

export async function createCatalogSection(url) {
  const { page = 1, ...rest } = categoryQuery(url);
  const promise = requestProducts(buildQuery({ page, ...rest }));

  const changePage = (newPage) =>{
    location.hash = createCatalogHash( {...rest, page: newPage })
  }

 const onSuccess = (json) => {
    const { count, limit, products } = json;
    console.log(json)
    const $list = createListOfElements(products, createCatalogCard);
    const $pagination = createPaginationNavigation(count, limit, Number(page), PAGINATION_BUTTONS);
    return createCatalog(changePage, $list, $pagination);
  };
  const onError = (json) => {
     return createCatalog(()=>{}, catalogError(), "");
  };

  const handler = responseHandler(onError, onSuccess)
  return await handler(promise);
}

function createCatalog(callback, $productList, $pagination) {
  const $section = document.createElement("section");
  $section.className = "catalog-section";

  const $container = document.createElement("div");
  $container.className = "container";

  const $showcase = document.createElement("div");
  $showcase.className = "catalog__showcase";

  const $pagListener = document.createElement("div");
  $pagListener.className = "catalog__pagination";
  $pagListener.append($pagination);

  $pagListener.addEventListener("click", (event) => {
    const page = event.target.dataset.page;
    if(!event.target.dataset.page){
      return 
    }
    callback(Number(page))
  });

  $showcase.append($pagListener);
  $showcase.append($productList);
  $container.append($showcase);
  $section.append($container);

  return $section;
}
