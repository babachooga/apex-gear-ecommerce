const createCategoryCard = ({ id, category }) => {
  const $button = document.createElement("button");
  $button.className = "category-card"
  $button.dataset.categoryId = id;
  $button.innerText = category;
  return $button;
};

const createList = (array, callback) => {
  const ul = document.createElement("ul");
  array.forEach((element) => {
    const $li = document.createElement("li");
    const result = callback(element);
    $li.append(result);
    ul.append($li);
  });
  return ul;
};

export function createCategoryPage(categories = []) {
  const $section = document.createElement("section");
  $section.className = "categories-section";
  
  const $nav = document.createElement("nav");
  const $list = createList(categories, createCategoryCard);

  $nav.append($list);
  $section.append($nav);
  return $section;
}
