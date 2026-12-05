export function categorySection(categories) {
  const $section = document.createElement("section");
  $section.className = "categories-section";

  const $nav = document.createElement("nav");
  const $list = createListOfElements(categories, createCategoryCard);

  $nav.append($list);
  $section.append($nav);
  return $section;
}