import { addProduct } from "../../../api/addProduct.js";
import { notify, handlerPromise } from "../../../main.js";
import { token } from "../../../utilites.js";

const message_time = 1000;

export function createCatalogCard({ id, name, brand, color, weight, price }) {
  const $card = document.createElement("article");
  $card.className = "catalog-card";

  const $media = document.createElement("div");
  $media.className = "catalog-card__media";

  const $img = document.createElement("img");
  $img.src = "./src/images/catalog/no-image.jpg";
  $img.alt = name;
  $img.className = "catalog-card__img";

  const $brand = document.createElement("span");
  $brand.className = "catalog-card__brand";
  $brand.textContent = brand;

  $media.append($img, $brand);

  const $body = document.createElement("div");
  $body.className = "catalog-card__body";

  const $title = document.createElement("h3");
  $title.className = "catalog-card__title";
  $title.textContent = name;

  const $meta = document.createElement("div");
  $meta.className = "catalog-card__meta";

  const $color = document.createElement("span");
  $color.className = "catalog-card__tag";
  $color.textContent = `Color: ${color}`;

  const $weight = document.createElement("span");
  $weight.className = "catalog-card__tag";
  $weight.textContent = `Weight: ${weight} g`;

  $meta.append($color, $weight);

  const $footer = document.createElement("div");
  $footer.className = "catalog-card__footer";

  const $price = document.createElement("span");
  $price.className = "catalog-card__price";
  $price.textContent = `${price}`;

  const $basketButton = document.createElement("button");
  $basketButton.className = "catalog-card__btn";
  $basketButton.id = "buttonBuy";

  const $imageBasket = document.createElement("img");
  $imageBasket.src = "./src/images/catalog/icons/basket.svg";
  $imageBasket.alt = "";
  $imageBasket.className = "icon";

  const $btnText = document.createElement("span");
  $btnText.textContent = "Add to basket";

  $card.addEventListener("click", async (event) => {
    if (event.target.closest("#buttonBuy")) {
      const promise = addProduct(id, token.extractToken());
      await handlerPromise(promise, {
        onSuccess: () => notify("message", { message: "Added!" }, message_time),
        onError: (json) => notify("error", json, message_time),
      });
    }
    return;
  });

  $basketButton.append($imageBasket, $btnText);
  $footer.append($price, $basketButton);
  $body.append($title, $meta, $footer);
  $card.append($media, $body);

  return $card;
}
