import { createPaginationButton } from "./button.js";
import { createListOfElements } from "../../utilites.js";

export const getPagesQuantity = (total, limit) => {
  return Math.ceil(total / limit);
};

export const getCurrentPages = (currentPage, buttonsToShow, pagesQuantity) => { // 1 5 11
  const half = Math.floor(buttonsToShow / 2); 

  const a = Math.max(1, currentPage - half); 
  const b = Math.min(pagesQuantity, currentPage + half); 

  const pagesArray = []

  for (let i = a; i <= b ; i++) {
    pagesArray.push(i)
  }
  return pagesArray
};


export const createPaginationNavigation = (total, limit, current, buttonToShow) =>{ 
    const totalPages = getPagesQuantity(total, limit)
    const currentPages = getCurrentPages(current, buttonToShow, totalPages);

    return createListOfElements(currentPages, createPaginationButton)
}