import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";
import { productsSanitizer } from "../../api/products.js";
import { requestProducts } from "../../api/products.js";

import { createCatalogCard } from "./catalogCard/catalogCard.js";
import { catalogError } from "./catalogError.js";

import { createPaginationNavigation } from "../../components/pagination/pagination.js";
import { createPaginationButton } from "../../components/pagination/button.js";

import { createListOfElements, buildQuery, parseQuery } from "../../utilites.js";

const PAGINATION_BUTTONS = 5;

const events = {
  onAddToBasket: (id) => {},
  onNextPage: (page) => {
    const [route, query] = location.hash.split("?");
    const object = parseQuery(`?${query}`);
    const string = buildQuery({...object, page})
    location.hash = `${route}${string}`
  },
};

export async function createCatalogSection(url) {
  const queryObject = parseQuery(url.search);
  const validQueryObject = productsSanitizer.filterValid(queryObject); 
  const { page = 1, ...rest } = validQueryObject;
  const promise = requestProducts(buildQuery({ page, ...rest }));


  const onError = (json) => {
    alert("something went wrong...")
  };
  const onSuccess = (json) => {
    const { count, limit, products } = json;
    const nigation = createPaginationNavigation(count, limit, page, PAGINATION_BUTTONS);
    return createCatalog(events, products, nigation);
  };

  const handler = responseHandler(onError, onSuccess);
  return await handler(promise);
}

function createCatalog(events = {}, products = [], pagination = []) {
  const { onAddToBasket, onNextPage } = events

  const $section = document.createElement("section");
  $section.className = "catalog-section";

  const $container = document.createElement("div");
  $container.className = "container";

  try {
    const $showcase = createListOfElements(products, createCatalogCard);
    const $pagination = createListOfElements(pagination, createPaginationButton);

    $showcase.addEventListener("click", (event) => {
      const productId = event.target.dataset.productId
      if(!productId){
        return
      }
      onAddToBasket(Number(productId))
    });
    $pagination.addEventListener("click", (event) => {
      const page = event.target.dataset.page
      if(!page){
        return 
      }
      onNextPage(Number(page))
    });

    $container.append($showcase, $pagination);
  } catch {
    const $error = catalogError();
    $container.append($error);
  }

  $section.append($container);

  return $section;
}
