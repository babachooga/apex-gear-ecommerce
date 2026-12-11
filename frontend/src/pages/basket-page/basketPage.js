import { getBasket } from "../../api/basket.js";
import { handlerPromise, notify } from "../../main.js";
import { createListOfElements } from "../../utilites.js";
import { createBasketCard } from "./basketCard.js";
import { Basket } from "./basket.js";

const basket_message_time = 5000;

var onSuccess = (json) => {
  const basket = new Basket(json);
  return updateBasketSection(basket.getBasket(), basket.getFullPrice());
};
var onError = (json) => {
  notify("error", json, basket_message_time);
  return updateBasketSection();
};

const event = {
  add: ()=>{},
  remove: ()=>{},
  delete: ()=>{},
}

export async function createBasketSection() {
  const promise = getBasket(localStorage.getItem("token"));
  return await handlerPromise(promise, { onSuccess, onError });
}

function updateBasketSection(basket = [], totalPrice = 0) {
  const $section = document.createElement("section");
  $section.className = "section basket-section";

  const $title = document.createElement("h1");
  $title.textContent = "Корзина";

  const $container = document.createElement("div");
  $container.className = "container basket__container";

  $container.append($title);
  if(basket.length > 0){
    const $list = createListOfElements(basket, createBasketCard)
    $container.append($list);
  }else{
    $container.append("Your basket is empty");
  }


  $section.append($container);
  return $section
}
