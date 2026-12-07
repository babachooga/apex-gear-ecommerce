import { createListOfElements, createLink } from "../../utilites.js";

function createHeaderButton ({ name, icon}) {
  const $button = document.createElement("button");
  $button.className = "header-button";

  const $link = createLink(`#${name}`, name);
  const $image = document.createElement("img");
  $image.className = "icon";
  $image.setAttribute("src", icon)
  $button.append($image, $link);

  return $button;
};

export const createHeader = (links) => {
  const $header = document.createElement("header");
  $header.className = "header";

  const $container = document.createElement("div");
  $container.className = "container header__container";

  const $title = document.createElement("p");
  $title.innerText = "Name";

  const $listOfLinks = createListOfElements(links, createHeaderButton);
  const $nav = document.createElement("nav");
  $nav.className = "header__nav"

  $nav.append($listOfLinks);
  $container.append($title, $nav);
  $header.append($container);

  return $header;
};
