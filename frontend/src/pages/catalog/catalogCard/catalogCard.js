export function s(product) {
  const $card = document.createElement("article");
  $card.classList.add("product-card");

  const $title = document.createElement("h3");
  $title.textContent = product.name;

  const $brand = document.createElement("p");
  $brand.textContent = `Бренд: ${product.brand}`;

  const $color = document.createElement("p");
  $color.textContent = `Цвет: ${product.color}`;

  const $weight = document.createElement("p");
  $weight.textContent = `Вес: ${product.weight} г`;

  const $price = document.createElement("p");
  $price.textContent = `Цена: ${product.price} ₽`;

  const $basketButton = document.createElement("button");
  const $imageBasket = document.createElement("img");
  $imageBasket.src = "../frontend/src/images/catalog/icons/basket.svg";
  $imageBasket.className = "icon"

  $basketButton.dataset.productId = product.id;
  $basketButton.textContent = "Add to basket";
  $basketButton.append($imageBasket);

  $card.append($title, $brand, $color, $weight, $price, $basketButton);

  return $card;
}

export function createCatalogCard(product) {
  const $card = document.createElement("article");
  $card.className = "catalog-card";

  // 1. Блок под будущую картинку-заглушку + бейдж бренда
  const $media = document.createElement("div");
  $media.className = "catalog-card__media";

  const $img = document.createElement("img");
  $img.src = "./src/images/catalog/no-image.jpg";
  $img.alt = product.name;
  $img.className = "catalog-card__img";

  const $brand = document.createElement("span");
  $brand.className = "catalog-card__brand";
  $brand.textContent = product.brand;

  $media.append($img, $brand);

  const $body = document.createElement("div");
  $body.className = "catalog-card__body";

  const $title = document.createElement("h3");
  $title.className = "catalog-card__title";
  $title.textContent = product.name;

  const $meta = document.createElement("div");
  $meta.className = "catalog-card__meta";

  const $color = document.createElement("span");
  $color.className = "catalog-card__tag";
  $color.textContent = `Color: ${product.color}`;

  const $weight = document.createElement("span");
  $weight.className = "catalog-card__tag";
  $weight.textContent = `Weight: ${product.weight} g`;

  $meta.append($color, $weight);

  const $footer = document.createElement("div");
  $footer.className = "catalog-card__footer";

  const $price = document.createElement("span");
  $price.className = "catalog-card__price";
  $price.textContent = `$${product.price}`;

  const $basketButton = document.createElement("button");
  $basketButton.className = "catalog-card__btn";
  $basketButton.dataset.productId = product.id;

  const $imageBasket = document.createElement("img");
  $imageBasket.src = "./src/images/catalog/icons/basket.svg";
  $imageBasket.alt = "";
  $imageBasket.className = "icon";

  const $btnText = document.createElement("span");
  $btnText.textContent = "Add to basket";

  $basketButton.append($imageBasket, $btnText);
  $footer.append($price, $basketButton);

  $body.append($title, $meta, $footer);
  $card.append($media, $body);

  return $card;
}
