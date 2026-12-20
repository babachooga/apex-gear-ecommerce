import { error } from "./responces_for_client/Errors/error.js";

const MAX_DATA_SIZE_BYTE = 1024

export function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalSize = 0
    req.on("data", (chunk) => {
      totalSize += Buffer.byteLength(chunk)
      if (totalSize > MAX_DATA_SIZE_BYTE) {
        reject(new error.ClientError(413,"data length is too large"))
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try{
        const string = Buffer.concat(chunks).toString();
        const json = JSON.parse(string || "{}");
        resolve(json);
      }catch{
        reject(new error.ClientError(400, "invalid data format"))
      }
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

export function parseQuery(queryString) {
  try{
    const array = queryString.split("?")[1].split('&');
    return array.reduce((acc, string) => {
      const [key, value] = string.split("=");
      acc[key] = value;
      return acc;
    }, {});

  }catch{
    return {}
  }
}