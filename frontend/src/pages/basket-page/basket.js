export class Basket {
  #basket;
  constructor(basket = []) {
    this.#basket = basket;
  }
  getBasket() {
    return this.#basket.slice(1);
  }
  getFullPrice() {
    return this.#basket.reduce((acc, { price, quantity }) => {
        acc += price * quantity
        return acc
    }, 0);
  }
}
