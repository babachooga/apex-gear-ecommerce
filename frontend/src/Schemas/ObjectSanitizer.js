export class ObjectSanitizer {
  constructor(object) {
    this.object = object;
  }
  filterValid(object) {
    const entries = Object.entries(object);
    const shape = this.object.getShape();

    return entries.reduce((acc, [key, value]) => {
      const schema = shape[key];
      if (schema) {
        if (schema.isValid(value)) {
          acc[key] = value;
        }
        return acc;
      }
      return acc;
    }, {});
  }
}
