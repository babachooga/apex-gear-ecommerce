import { createFormSection } from "./pages/login-page/loginPage.js";
import { createCategorySection } from "./pages/category-page/categoryPage.js";
import { createCatalogSection } from "./pages/catalog/catalog.js";
import { createServerErrorPage } from "./pages/serverError-page/serverErrorPage.js";
import { createBasketSection } from "./pages/basket-page/basketPage.js";
import { notFoundPage } from "./pages/notFound-page/notFoundPagge.js";

import { createHeader } from "./components/header/header.js";

import { promiseHanlder } from "./apiResponseHander/apiResponseHander.js";

import { updataApp } from "./utilites.js";
import { hashRouting } from "./hashRouting/hashRouting.js";

import { createNotification } from "./components/notification/notification.js";

import { createLoader } from "./components/loading/loading.js";

const $app = document.getElementById("app")
const $appHead = document.getElementById("app-head");
const $appBody = document.getElementById("app-body");

export const toggleLoader = createLoader(document.body)

export const handlerPromise = promiseHanlder(() =>
  updataApp($appBody, createServerErrorPage()),
);
export const notify = createNotification($app);

const $header = createHeader([
  { name: "login", icon: "../frontend/src/images/header/icons/login.svg" },
  { name: "categories", icon: "../frontend/src/images/header/icons/shop.svg" },
  { name: "basket", icon: "../frontend/src/images/header/icons/basket.svg" },
]);
$appHead.append($header);

const hashRouter = {
  notFound: (url) => {
    updataApp($appBody, notFoundPage());
  },
  '#login': (url) => {
    updataApp($appBody, createFormSection());
  },
  '#categories': (url) => {
    updataApp($appBody, createCategorySection());
  },
  '#catalog': (url) => {
    updataApp($appBody, createCatalogSection(url));
  },
  '#basket': () => {
    updataApp($appBody, createBasketSection());
  },
};

window.addEventListener("hashchange", async () => {
  const url = new URL(`${location.origin}${location.hash}`);
  const { route } = hashRouting(location.hash);
  const mapping = hashRouter[route] ?? hashRouter.notFound;
  mapping();
});

location.hash = "#login"