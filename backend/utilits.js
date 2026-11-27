const MAX_DATA_SIZE = 1024 * 100; // тело запроса не должно привышать 100кб или 50 кб, нужно выбрать значение и обновить функцию чтения тела.

export function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => {
      chunks.push(chunk);
    });
    req.on("end", () => {
      const string = Buffer.concat(chunks).toString();
      const json = JSON.parse(string || "{}");
      resolve(json);
    });
    req.on("error", reject);
  });
}

export function extractToken(authorization) {
  try {
    const [scheme, token] = authorization.split(" ");
    return token;
  } catch (error) {
    return false;
  }
}