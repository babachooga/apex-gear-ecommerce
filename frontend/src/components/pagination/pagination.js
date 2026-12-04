export const getPagesQuantity = (total, limit) => {
  return Math.ceil(total / limit);
};

export const getCurrentPages = (currentPage, buttonsToShow, pagesQuantity) => {
  const half = Math.floor(buttonsToShow / 2); 

  const a = Math.min(pagesQuantity - buttonsToShow, Math.max(1, currentPage - half)); 
  const b = Math.max(buttonsToShow, Math.min(pagesQuantity, currentPage + half)); 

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