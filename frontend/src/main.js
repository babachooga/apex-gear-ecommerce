import { getCategories } from "./api/category.js";
import { createFormSection } from "./pages/login-page/loginPage.js";
import { createCategorySection } from "./pages/category-page/categoryPage.js";
import { createHeader } from "./components/header/header.js";
const $appHead = document.getElementById("app-head");
const $appBody = document.getElementById("app-body");

const hashRoutingPages = {
  login: () => updataApp($appBody, createFormSection()),
  categories: () => updataApp($appBody, createCategorySection()),
};

const routes = Object.keys(hashRoutingPages);
const $header = createHeader(routes);
$appHead.append($header);

async function updataApp(container, section) {
  container.innerHTML = "";
  container.append(await section);
}

const changePage = (routeMapping, defaultRoute) => (route) => {
  const func = routeMapping[route] ?? defaultRoute;
  func();
};

const a = changePage(hashRoutingPages, hashRoutingPages.notfound); // Сейчас страницы для 404 не существует

window.addEventListener("hashchange", async () => {
  const hashRoute = location.hash.slice(1);
  a(hashRoute);
});
