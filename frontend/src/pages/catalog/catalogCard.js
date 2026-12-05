export function createCatalogCard(product) {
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
