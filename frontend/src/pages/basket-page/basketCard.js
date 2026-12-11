export const createBasketCard = ({ id, name, brand, color, price, quantity }) => {
const $card = document.createElement("article");
$card.dataset.productId = id;

const $title = document.createElement("h3");
$title.textContent = name;

const $brand = document.createElement("p");
$brand.textContent = `Бренд: ${brand}`;

const $color = document.createElement("p");
$color.textContent = `Цвет: ${color}`;

const $price = document.createElement("p");
$price.textContent = `Цена: ${price} ₽`;

const $quantity = document.createElement("div");
const $minus = document.createElement("button");
$minus.textContent = "−";
const $count = document.createElement("span");
$count.textContent = quantity;
const $plus = document.createElement("button");
$plus.textContent = "+";
$quantity.append($minus, $count, $plus);

const $remove = document.createElement("button");
$remove.textContent = "Удалить";

$card.append($title, $brand, $color, $price, $quantity, $remove);
return $card;
};