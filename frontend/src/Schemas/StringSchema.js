import { Schema } from "./Schema.js";

export class StringSchema extends Schema {
  min(min) {
    return this.addFunction((string) => string.length >= min);
  }
  max(max) {
    return this.addFunction((string) => string.length <= max);
  }
  defiend() {
    return this.addFunction((string) => string !== undefined);
  }
  isValid(value){
    const isString = typeof value === "string"
    if(!isString){
      return false
    }
    return super.isValid(value)
  }
}
