import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";
import { getProducts } from "../../api/products.js";
import { createCatalogCard } from "./catalogCard.js";
import { createListOfElements } from "../../utilites.js";

const handler = responseHandler(()=>{}, (json)=>json)

export async function createCatalogSection (){
  const {count, products} = await handler(getProducts());
  const $section = createCatalog(products)
  return $section
}

function createCatalog(arrayProducts) {
  const $section = document.createElement("section");

  const $showcase = document.createElement("div");
  $showcase.className = "catalog__showcase";

  const $productsList = createListOfElements(arrayProducts, createCatalogCard);

  $showcase.append($productsList);
  $section.append($showcase);
  return $section;
}
