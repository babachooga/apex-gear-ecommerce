import { basketActions } from "../basketActions/actions.js";

const actions = {
  addItem: (id, quantity) => {
    return basketActions.addProduct(id, quantity + 1);
  },
  removeItem: (id, quantity) => {
    return basketActions.removeProduct(id, quantity - 1);
  },
  deleteItem: (id, quantity) => {
    return basketActions.deleteProduct(id, 0);
  },
};

export const dispatchEventName = "basket-change";

export const createBasketCard = ({ id, name, brand, color, price, quantity, }) => {
  const $card = document.createElement("article");
  $card.className = "basket-card";
  $card.dataset.productId = id;

  const $title = document.createElement("h3");
  $title.textContent = name;

  const $brand = document.createElement("p");
  $brand.textContent = `brand: ${brand}`;

  const $color = document.createElement("p");
  $color.textContent = `color: ${color}`;

  const $price = document.createElement("p");
  $price.textContent = `price ${price}`;

  const $quantity = document.createElement("div");
  const $minus = document.createElement("button");
  $minus.textContent = "−";
  $minus.dataset.action = "removeItem";
  const $count = document.createElement("span");
  $count.textContent = quantity;
  const $plus = document.createElement("button");
  $plus.textContent = "+";
  $plus.dataset.action = "addItem";
  $quantity.append($minus, $count, $plus);
  const $remove = document.createElement("button");
  $remove.textContent = "delete";
  $remove.dataset.action = "deleteItem";

  $title.className = "basket-card__title";
  $brand.className = "basket-card__brand";
  $color.className = "basket-card__color";
  $price.className = "basket-card__price";
  $quantity.className = "basket-card__quantity";
  $remove.className = "basket-card__remove";

  $card.addEventListener("click", async (event) => {
    const validAction = event.target.closest(`[data-action]`);

    if (validAction) {
      const key = validAction.dataset.action;
      await actions[key](id, quantity);

      $card.dispatchEvent(new Event(dispatchEventName, { bubbles: true }));
    }

    return;
  });

  $card.append($title, $brand, $color, $price, $quantity, $remove);
  return $card;
};
