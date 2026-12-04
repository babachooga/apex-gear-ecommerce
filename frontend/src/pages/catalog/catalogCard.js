export function createCatalogCard (product){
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

  const $description = document.createElement("p");
  $description.textContent = product.description;

  const $price = document.createElement("p");
  $price.textContent = `Цена: ${product.price} ₽`;

  $card.append($title, $brand, $color, $weight, $description, $price);

  return $card;
};
