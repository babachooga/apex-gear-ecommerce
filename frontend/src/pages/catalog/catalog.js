import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";
// import { getProducts } from "../../api/products.js";
import { createCatalogCard } from "./catalogCard.js";
import { createListOfElements } from "../../utilites.js";
import { createPaginationNavigation } from "../../components/pagination/pagination.js";
import { catalogError } from "./catalogError.js";

import { schemas } from "../../Schemas/index.js";
import { buildQuery, parseQuery } from "../../utilites.js";
import { requestProducts } from "../../api/products.js";


const queryStringSchema = new schemas.ObjectSchema().shape({
  page: new schemas.NumberSchema().defiend().moreThan(0).integer(),
  category: new schemas.NumberSchema().defiend().moreThan(0).integer(),
}).objectSchema;

const sanitizer = new schemas.ObjectSanitizer(queryStringSchema);

export async function createCatalogSection(url) {
  const queryObject = parseQuery(url);
  const validObject = sanitizer.filterValid(queryObject);

  const { page = 1 } = validObject;

  const queryString = buildQuery({ page, ...validObject });
  const promise = requestProducts(queryString);

  const onSuccess = (json) => {
    const { count, limit, products } = json;
    const $list = createListOfElements(products, createCatalogCard);
    const $pagination = createPaginationNavigation(count, limit, Number(page), 5);
    return createCatalog($list, $pagination);
  };
  const onError = (json) => {
    return createCatalog(catalogError(), "");
  };

  const hander = responseHandler(onError, onSuccess)
  return await hander(promise)
}

function createCatalog($productList, $pagination) {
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
    if (!page) {
      return;
    }
    const url = new URL(`${location.origin}` + `${location.hash.replace("#","/")}`)
    const object = parseQuery(url)
    const objectQuery = {...object, page: Number(page)}
    location.hash = `#catalog${buildQuery(objectQuery)}`;
  });

  $showcase.append($pagListener);
  $showcase.append($productList);
  $container.append($showcase);
  $section.append($container);

  return $section;
}
