import { productsSanitizer } from "../../api/products.js";
import { requestProducts } from "../../api/products.js";
import { addProduct } from "../../api/addProduct.js";

import { createCatalogCard } from "./catalogCard/catalogCard.js";
import { catalogError } from "./catalogError.js";

import { createPaginationNavigation } from "../../components/pagination/pagination.js";
import { createPaginationButton } from "../../components/pagination/button.js";
import {
  createListOfElements,
  buildQuery,
  parseQuery,
} from "../../utilites.js";

import { notify, handlerPromise } from "../../main.js";

const PAGINATION_BUTTONS = 5;

const onSuccess = () => notify("message", { message: "Added!" }, 1000);
const onError = (json) => notify("error", json, 1000);

const events = {
  onAddToBasket: (id) => {
    const promise = addProduct(id, localStorage.getItem("token"));
    return handlerPromise(promise, { onSuccess, onError });
  },
  onNextPage: (page) => {
    const [route, query] = location.hash.split("?");
    const object = parseQuery(`?${query}`);
    const string = buildQuery({ ...object, page });
    location.hash = `${route}${string}`;
  },
};
import { hashRouting } from "../../hashRouting/hashRouting.js";
export async function createCatalogSection() {
  const { route, query } = hashRouting(location.hash);
  const queryObject = parseQuery(query);
  const validQueryObject = productsSanitizer.filterValid(queryObject) ;
  const { page = 1, ...rest } = validQueryObject;
  const promise = requestProducts(buildQuery({ page: Number(page), ...rest }));

  const onError = (json) => {
    return createCatalog({}, [], []);
  };
  const onSuccess = (json) => {
    const { count, limit, products } = json;
    const navigation = createPaginationNavigation(
      count,
      limit,
      Number(page),
      PAGINATION_BUTTONS,
    );
    return createCatalog(events, products, navigation);
  };

  return await handlerPromise(promise, { onSuccess, onError });
}

function createCatalog(events = {}, products = [], pagination = []) {
  const { onAddToBasket, onNextPage } = events;

  const $section = document.createElement("section");
  $section.className = "catalog-section";

  const $container = document.createElement("div");
  $container.className = "catalog-section__container container";

  if (products.length > 0) {
    const $showcase = createListOfElements(products, createCatalogCard);
    $showcase.className = "catalog__showcase";
    const $pagination = createListOfElements(
      pagination,
      createPaginationButton,
    );
    $pagination.className = "catalog__pagination";
    $showcase.addEventListener("click", (event) => {
      const $product = event.target.closest('[data-product-id]')
      if (!$product) {
        return;
      }
      onAddToBasket(Number($product.dataset.productId));
    });
    $pagination.addEventListener("click", (event) => {
      const page = event.target.dataset.page;
      if (!page) {
        return;
      }
      onNextPage(page);
    });
    $container.append($showcase, $pagination);
  } else {
    $container.append(catalogError());
  }

  $section.append($container);

  return $section;
}
