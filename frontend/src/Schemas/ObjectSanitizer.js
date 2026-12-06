export class ObjectSanitizer {
  constructor(objectSchema) {
    this.objectSchema = objectSchema;
  }
  filterValid(object) {
    const entries = Object.entries(object);
    
    const validatedObject = {} 
    
    for (const [key, value] of entries) {
      const schema = this.objectSchema[key];

      if (!schema) {
        continue
      }
      if (schema.isValid(value)) {
        validatedObject[key] = value
      }
    }
    
    return validatedObject;
  }
}
