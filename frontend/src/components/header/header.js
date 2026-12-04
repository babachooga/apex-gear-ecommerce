import { createListOfElements, createLink } from "../../utilites.js";

const format = (values) => {
  return values.map((value) => {
    return createLink(`#${value}`, value);
  });
};

export const createHeader = (links) => {
  const $header = document.createElement("header");
  $header.className = "header";

  const $links = format(links);

  const $container = document.createElement("div");
  $container.className = "container header__container";

  const $title = document.createElement("p");
  $title.innerText = "Name";

  const $nav = document.createElement("nav");
  $nav.className = "header__nav"
  const $listOfLinks = createListOfElements($links);

  $nav.append($listOfLinks);
  $container.append($title, $nav);
  $header.append($container);

  return $header;
};
