import { createCategoryPage } from "./pages/category-page/categoryPage.js";
import { getCategories } from "./api/category.js";
import { createLoginPage } from "./pages/login-page/loginPage.js";
const $app = document.getElementById("app");
const categories = await getCategories();
const array = await categories.json();

const $categoryPage = createCategoryPage(array);

console.log($app.append(createLoginPage()));
