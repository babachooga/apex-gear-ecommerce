import { getBasket } from "../../api/basket.js";
import { handlerPromise, notify } from "../../main.js";
import { createListOfElements } from "../../utilites.js";
import { createBasketCard } from "./basketCard.js";
import { basketState } from "../../basket.js";

import {
  addProduct,
  removeProduct,
  deleteProduct,
} from "./basketActions/actions.js";

const message_time = 1000;

const events = {
  addItem: async (productId, quantity) => {
    return addProduct(productId, quantity + 1);
  },
  removeItem: async (productId, quantity) => {
    return removeProduct(productId, quantity - 1);
  },
  deleteItem: async (productId) => {
    return deleteProduct(productId, 0);
  },
};

export async function createBasketSection() {
  const promise = getBasket(localStorage.getItem("token"));
  return await handlerPromise(promise, {
    onSuccess: (json) => {
      basketState.basket = basketState.basket.updateBasket(json);
      notify("message", { message: "wellcome!" }, message_time);
      return updateBasketSection(events, basketState.basket);
    },
    onError: (json) => {
      notify("error", json, message_time);
      return updateBasketSection();
    },
  });
}

async function updateBasketSection(events = {}, basket) {
  const $section = document.createElement("section");
  $section.className = "section basket-section";

  const $title = document.createElement("h1");
  $title.textContent = "basket";

  const $container = document.createElement("div");
  $container.className = "container basket__container";

  let $showcase = createList(basket.getBasket(), basket.getFullPrice());

  $container.addEventListener("click", async (event) => {
    const $productCard = event.target.closest(`[data-product-id]`);
    const $buttonElement = event.target.closest(`[data-action]`);
    const productId = Number($productCard.dataset.productId);
    const productData = basketState.basket.getProduct(productId);
    const action = $buttonElement.dataset.action;
    if (!productData) {
      return;
    }
    if (!(action in events)) {
      return;
    }
    const func = events[action];
    const { quantity, ...product } = productData;
    await func(product.id, quantity);

    const $newList = await updateBasketList()
    $showcase.replaceWith($newList)
    $showcase = $newList
  });
  $container.append($title, $showcase);

  $section.append($container);
  return $section;
}

async function updateBasketList() {
  await updateBasket();
  const basket = basketState.basket
  return createList(basket.getBasket(), basket.getFullPrice());
}

function updateBasket() {
  const promise = getBasket(localStorage.getItem("token"));
  return handlerPromise(promise, {
    onSuccess: (json) => {
      basketState.basket = basketState.basket.updateBasket(json);
    },
    onError: (json) => {
      notify("error", json, message_time);
    },
  });
}
function createList(array = [], fullPrice) {
  const $showcase = document.createElement("div");
  if (array.length > 0) {
    const $list = createListOfElements(array, createBasketCard);
    const $totalPrice = document.createElement("p");
    $totalPrice.textContent = fullPrice;
    $showcase.append($list, $totalPrice);
  } else {
    $showcase.append("Your basket is empty");
  }
  return $showcase;
}
