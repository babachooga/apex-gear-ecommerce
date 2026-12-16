import { createListOfElements } from "../../utilites.js";
import { getCategories } from "../../api/category.js";
import { handlerPromise } from "../../main.js";

function createCategoryCard({ id, category, img_url }) {
  const $link = document.createElement("a");
  $link.href = `#catalog?page=1&category=${id}`;
  $link.className = "category-card";
  const $img = document.createElement("img");
  $img.src = `./src/${img_url}`;
  $img.alt = category;
  $img.className = "category-card__img";

  const $overlay = document.createElement("div");
  $overlay.className = "category-card__overlay";

  const $badge = document.createElement('span');
  $badge.className = 'category-card__id';
  $badge.textContent = id;

  const $title = document.createElement("h3");
  $title.className = "category-card__title";
  $title.textContent = category;

  const $action = document.createElement("span");
  $action.className = "category-card__action";
  $action.textContent = "look up";

  $overlay.append($title, $action);
  $link.append($badge, $img, $overlay);

  return $link;
}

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

  const $title = document.createElement("h1")
  $title.className = 'categories-section__title title-bold'
  $title.innerText = "EXPLORE CATEGORIES"

  const $titleDescription = document.createElement("span")
  $titleDescription.className = "categories-section__description text-small"
  $titleDescription.textContent = "Find the right gear for your adventure — browse our curated alpine collections."

  const $container = document.createElement("div");
  $container.className = "categories-section__container container";

  $container.append($title, $titleDescription);

  if (categories.length > 0) {
    const $list = createListOfElements(categories, createCategoryCard);
    $list.className = "categories-section__showcase"
    $list.addEventListener("click", (event) => {
      const category = +event.target.dataset.categoryId;
      if (!category) {
        return;
      }
      location.hash = `#catalog?page=1&category=${category}`;
    });
    
    $container.append($list);
  } else {
  }

  $section.append($container);
  return $section;
}
