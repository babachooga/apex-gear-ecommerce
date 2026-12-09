import { Schema } from "./Schema.js";

export class ObjectSchema extends Schema {
  objectSchema = {};
  shape(object) {
    this.objectSchema = object;
    return this;
  }
  getShape(){
    return this.objectSchema
  }
  isValid(object) {
    const entries = Object.entries(object);
    for (const [key, value] of entries) {
      const schema = this.objectSchema[key]
      if(!schema){
        return false
      }
      if(!schema.isValid(value)){
        return false
      }
    }
    return true
  }
}
