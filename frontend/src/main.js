import { createFormSection } from "./pages/login-page/loginPage.js";
import { createCategorySection } from "./pages/category-page/categoryPage.js";
import { createCatalogSection } from "./pages/catalog/catalog.js";
import { createHeader } from "./components/header/header.js";
import { BASE_URL } from "./config.js";

const $appHead = document.getElementById("app-head");
const $appBody = document.getElementById("app-body");

const hashRouter = {
  notFound: (url) => {
    alert(404, "not found");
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

const routes = Object.keys(hashRouter).slice(1); //цифра 3 сейчас является фиксорованной
const $header = createHeader(routes);
$appHead.append($header);

async function updataApp(container, sectionCreation) {
  container.innerHTML = "";
  container.append(await sectionCreation);
}

window.addEventListener("hashchange", async () => {
  const url = new URL(`${location.origin}${location.hash.replace("#","/")}`);
  console.log(url)
  const route = url.pathname.slice(1)
  const mapping = hashRouter[route] ?? hashRouter.notFound
  mapping(url)
});
