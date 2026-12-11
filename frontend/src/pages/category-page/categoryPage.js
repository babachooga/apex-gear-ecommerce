import { createListOfElements } from "../../utilites.js";
import { getCategories } from "../../api/category.js";
import { handlerPromise } from "../../main.js";

const createCategoryCard = ({ id, category }) => {
  const $button = document.createElement("button");
  $button.className = "category-card";
  $button.dataset.categoryId = id;
  $button.innerText = category;
  return $button;
};

export async function createCategorySection() {
  const promise = getCategories();

  const data = await handlerPromise(promise, {
    onError: () => [],
    onSuccess: (array) => array,
  });
  return categorySection(data);
}

export function categorySection(categories) {
  const $section = document.createElement("section");
  $section.className = "categories-section";
  const $container = document.createElement("div");
  $container.className = "categories-section__container container"

  // Сейчас есть проверка на получение пустого массива, но  она не закончена до конца.
  // Нужно придумать сообщение, отделную функцию для всего или для каждой страницы. Чтобы вывести сообщение.
  if (categories.length > 0) { 
    const $list = createListOfElements(categories, createCategoryCard);
    $list.addEventListener("click", (event) => {
      const category = +event.target.dataset.categoryId;
      if (!category) {
        return;
      }
      location.hash = `#catalog?page=1&category=${category}`;
    });

    $container.append($list);
  }else{
    
  }

  $section.append($container);
  return $section;
}
