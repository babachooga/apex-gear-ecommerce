import { getBasket } from "../../api/basket.js";
import { handlerPromise, notify } from "../../main.js";
import { createListOfElements } from "../../utilites.js";
import { basketState } from "../../basket.js";

import {
  createBasketCard,
  dispatchEventName,
} from "./basketCard/backetCard.js";

import { openCheckoutModal } from "../checkout-modal/checkoutModal.js";

const message_time = 1000;
const error_time = 3000;

export async function createBasketSection() {
  const promise = getBasket(localStorage.getItem("token"));
  return await handlerPromise(promise, {
    onSuccess: (json) => {
      basketState.basket = basketState.basket.updateBasket(json);
      return updateBasketSection(basketState.basket);
    },
    onError: (json) => {
      notify("error", json, error_time);
      return updateBasketSection(basketState.basket);
    },
  });
}

async function updateBasketSection(basket) {
  const $section = document.createElement("section");
  $section.className = "section basket-section";

  const $title = document.createElement("h1");
  $title.className = "basket__title";
  $title.textContent = "basket";
  const $subTitle = document.createElement("p");
  $subTitle.className = "basket__subtitle";
  $subTitle.textContent = "Everything you need for the summit";

  const $container = document.createElement("div");
  $container.className = "container basket__container";

  let $showcase = createList(basket.getBasket(), basket.getFullPrice());

  $container.addEventListener(dispatchEventName, async (event) => {
    const $newShowcase = await updateBasketList();
    $showcase.replaceWith($newShowcase);
    $showcase = $newShowcase;
    return;
  });

  $container.append($title, $subTitle, $showcase);
  $section.append($container);
  return $section;
}

async function updateBasketList() {
  await updateBasket();
  return createList(
    basketState.basket.getBasket(),
    basketState.basket.getFullPrice(),
  );
}

function updateBasket() {
  const promise = getBasket(localStorage.getItem("token"));
  return handlerPromise(promise, {
    onSuccess: (json) => {
      basketState.basket = basketState.basket.updateBasket(json);
    },
    onError: (json) => {
      notify("error", json, error_time);
    },
  });
}

function createList(array = [], fullPrice) {
  const $showcase = document.createElement("div");
  $showcase.className = "basket-showcase";

  if (array.length > 0) {
    const $list = createListOfElements(array, createBasketCard);
    $list.className = "basket-list";

    const $basketFooter = document.createElement("div");
    $basketFooter.className = "basket_footer";

    const $basketCheckout = document.createElement("button");
    $basketCheckout.className = "checkout-button";
    $basketCheckout.textContent = "checkout";

    const $totalPrice = document.createElement("p");
    $totalPrice.className = "basket-total";
    $totalPrice.textContent = `Total ${fullPrice}`;

    $basketCheckout.addEventListener("click", () => {
      const onConfirm = () => {
        $basketCheckout.dispatchEvent(
          new Event(dispatchEventName, { bubbles: true }),
        );
      };
      openCheckoutModal(fullPrice, onConfirm);
    });

    $basketFooter.append($basketCheckout, $totalPrice);
    $showcase.append($list, $basketFooter);
  } else {
    const $empty = document.createElement("p");
    $empty.className = "basket-empty";
    $empty.textContent = "Your basket is empty";
    $showcase.append($empty);
  }
  return $showcase;
}
