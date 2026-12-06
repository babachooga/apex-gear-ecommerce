export class Schema {
  stack = [];
  addFunction(fn) {
    this.stack.push(fn);
    return this;
  }
  isValid(value) {
    for(const checkFunction of this.stack){
        const isValid = checkFunction(value);
        if(!isValid){
            return false
        }
    }
    return true
  }
}