import { createListOfElements } from "../../utilites.js";
import { getCategories } from "../../api/category.js";
import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";

const createCategoryCard = ({ id, category }) => {
  const $button = document.createElement("button");
  $button.className = "category-card";
  $button.dataset.categoryId = id;
  $button.innerText = category;
  return $button;
};

const handler = responseHandler(
  () => [],
  (json) => json,
);

const getCategoriesArr = async () => {
  const promise = getCategories();
  return await handler(promise);
};


export async function createCategorySection (){
  const categoriesArray = await getCategoriesArr()
  const $categoriesSection = categorySection(categoriesArray)
  return $categoriesSection
}

export function categorySection(categories) {
  const $section = document.createElement("section");
  $section.className = "categories-section";

  const $nav = document.createElement("nav");
  const $list = createListOfElements(categories, createCategoryCard);

  $list.addEventListener("click",(event)=>{
    const category = +event.target.dataset.categoryId
    if(!category){
      return 
    }
    location.hash = `#catalog?page=1&category=${category}`
  })

  $nav.append($list);
  $section.append($nav);
  return $section;
}
