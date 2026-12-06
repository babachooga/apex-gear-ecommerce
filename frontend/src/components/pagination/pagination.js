export const getPagesQuantity = (total, limit) => {
  return Math.ceil(total / limit);
};

export const getCurrentPages = (currentPage, buttonsToShow, pagesQuantity) => {
  console.log(currentPage, buttonsToShow, pagesQuantity)
  // 11 страницы
  // хочу показать 7 кнопок
  const half = Math.floor(buttonsToShow / 2); // 3

  const a = Math.max(1, currentPage - half); // 1 - 3 = -2 = 1
  const b = Math.min(pagesQuantity, currentPage + half); //1 + 3 = 4 = 2

  const pagesArray = []

  for (let i = a; i <= b ; i++) {
    pagesArray.push(i)
  }
  return pagesArray
};

import { createPaginationButton } from "./button.js";
import { createListOfElements } from "../../utilites.js";

export const createPaginationNavigation = (total, limit, current, buttonToShow) =>{ 
    const totalPages = getPagesQuantity(total, limit)
    const currentPages = getCurrentPages(current, buttonToShow, totalPages);

    return createListOfElements(currentPages, createPaginationButton)
}