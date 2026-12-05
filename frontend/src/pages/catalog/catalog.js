import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";
import { getProducts } from "../../api/products.js";
import { createCatalogCard } from "./catalogCard.js";
import { createListOfElements, getNumberIfValid } from "../../utilites.js";
import { createPaginationNavigation } from "../../components/pagination/pagination.js";
import { catalogError } from "./catalogError.js";

const handler = responseHandler(
  () => {
    return { count: 0, products: [] };
  },
  (json) => json,
);

export async function createCatalogSection(url) {
  const promise = getProducts(url.search);
  const response = await handler(promise);
  const page = +url.searchParams.get("page");

  console.log(response)
  const error = catalogError()

  const { products, count, limit } = response;

  if(products.length < 1){
    return createCatalog(error, '');
  }

  const $list = createListOfElements(products, createCatalogCard);
  const $navigation = createPaginationNavigation(count, limit, page, 7);

  return createCatalog($list, $navigation);
}

function createCatalog($productList, $pagination) {
  const $section = document.createElement("section");
  $section.className = "catalog-section"

  const $container = document.createElement("div");
  $container.className = "container";

  const $showcase = document.createElement("div");
  $showcase.className = "catalog__showcase";

  const $pagListener = document.createElement("div");
  $pagListener.className = "catalog__pagination"
  $pagListener.append($pagination);

  $pagListener.addEventListener("click", (event) => {
    const page = +event.target.dataset.page;
    if (!page) {
      return;
    }
    location.hash = `#catalog?page=${page}`;
  });

  $showcase.append($pagListener);
  $showcase.append($productList);
  $container.append($showcase);
  $section.append($container);

  return $section;
}
