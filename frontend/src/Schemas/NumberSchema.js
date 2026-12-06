import { Schema } from "./Schema.js";

export class NumberSchema extends Schema {
  min(min) {
    return this.addFunction((number) => number >= min);
  }
  max(max) {
    return this.addFunction((number) => number <= max);
  }
  moreThan(num) {
    return this.addFunction((number) => number > num);
  }
  integer() {
    return this.addFunction((number) => Number.isInteger(number));
  }
  defiend() {
    return this.addFunction((number) => number !== undefined);
  }
  isValid(num){
    const toNumber = Number(num)
    const isNumber = typeof toNumber === "number"
    if(!isNumber){
      return false
    }
    return super.isValid(toNumber)
  }
}
