const removeProduct = (id, basket) => {
  return basket.map(({ quantity, ...product }) => {
    if ((product.id === id, basket)) {
      return { ...product, quantity: quantity - 1 };
    }
    return { ...product, quantity };
  });
};
const addProduct = (id, basket) => {
  return basket.map(({ quantity, ...product }) => {
    if (product.id === id) {
      return { ...product, quantity: quantity + 1 }; // тут хуйня завелась
    }
    return { ...product, quantity };
  });
};
const deleteProduct = (id, basket) => {
  return basket.filter((product) => product.id !== id);
};

export class Basket {
  #basket;
  constructor(basket = []) {
    this.#basket = basket;
  }
  getProduct(productId) {
    return this.#basket.find((product) => product.id === productId);
  }
  getBasket() {
    return this.#basket.slice();
  }
  getFullPrice() {
    return this.#basket.reduce((acc, { quantity, ...product }) => {
      acc += product.price * quantity;
      return acc;
    }, 0);
  }
  updateBasket(newBasket) {
    return new Basket(newBasket);
  }
}
