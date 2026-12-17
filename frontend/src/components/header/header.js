import { createListOfElements, createLink } from "../../utilites.js";

function createHeaderButton ({ name, icon}) {
  const $button = document.createElement("button");
  $button.className = "header-button";

  const $link = createLink(`#${name}`, name);
  const $image = document.createElement("img");
  $image.className = "icon";
  $image.setAttribute("src", icon)
  $link.append($image)
  $button.append($link);

  return $button;
};

export const createHeader = (links) => {
  const $header = document.createElement("header");
  $header.className = "header";

  const $container = document.createElement("div");
  $container.className = "container header__container";

  const $logoContainer = document.createElement("div");
  $logoContainer.className = "header__logo-container";

  const $logoIcon = document.createElement("img");
  $logoIcon.src = "./src/images/header/icons/logo.svg";
  $logoIcon.alt = "Apex Gear";
  $logoIcon.className = "header__logo-icon";

  const $logoText = document.createElement("span");
  $logoText.innerText = "APEX GEAR";

  $logoContainer.append($logoIcon, $logoText);


  const $listOfLinks = createListOfElements(links, createHeaderButton);
  $listOfLinks.className = 'header__nav__list'
  const $nav = document.createElement("nav");
  $nav.className = "header__nav"

  $nav.append($listOfLinks);
  $container.append($logoContainer, $nav);
  $header.append($container);

  return $header;
};
