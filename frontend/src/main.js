import { createFormSection } from "./pages/login-page/loginPage.js";
import { createCategorySection } from "./pages/category-page/categoryPage.js";
import { createCatalogSection } from "./pages/catalog/catalog.js";
import { notFoundPage } from "./pages/notFound-page/notFoundPagge.js";
import { createHeader } from "./components/header/header.js";

const $appHead = document.getElementById("app-head");
const $appBody = document.getElementById("app-body");

const $header = createHeader([
  { name: "login", icon: "../frontend/src/images/header/icons/login.svg" },
  { name: "categories", icon: "../frontend/src/images/header/icons/shop.svg" },
]);
$appHead.append($header);

const hashRouter = {
  notFound: (url) => {
    updataApp($appBody, notFoundPage());
  },
  login: (url) => {
    updataApp($appBody, createFormSection());
  },
  categories: (url) => {
    updataApp($appBody, createCategorySection());
  },
  catalog: (url) => {
    updataApp($appBody, createCatalogSection(url));
  },
};

async function updataApp(container, sectionCreation) {
  container.innerHTML = "";
  container.append(await sectionCreation);
}

window.addEventListener("hashchange", async () => {
  const url = new URL(`${location.origin}${location.hash.replace("#", "/")}`);

  const route = url.pathname.slice(1);
  const mapping = hashRouter[route] ?? hashRouter.notFound;
  mapping(url);
});
