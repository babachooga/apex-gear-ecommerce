export const createBasketCard = ({ id, name, brand, color, price, quantity }) => {
    const $card = document.createElement("article");
    $card.dataset['productId'] = id;

    const $title = document.createElement("h3");
    $title.textContent = name;

    const $brand = document.createElement("p");
    $brand.textContent = `[brand]: ${brand}`;

    const $color = document.createElement("p");
    $color.textContent = `[color]: ${color}`;

    const $price = document.createElement("p");
    $price.textContent = `[price]: ${price}`;

    const $quantity = document.createElement("div");
    const $minus = document.createElement("button");
    $minus.textContent = "−";
    $minus.dataset.action = "removeItem"
    const $count = document.createElement("span");
    $count.textContent = quantity;
    const $plus = document.createElement("button");
    $plus.textContent = "+";
    $plus.dataset.action = "addItem"
    $quantity.append($minus, $count, $plus);

    const $remove = document.createElement("button");
    $remove.textContent = "delete";
    $remove.dataset.action = "deleteItem"

    $card.append($title, $brand, $color, $price, $quantity, $remove);
    return $card;
};