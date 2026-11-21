export function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const string = Buffer.concat(chunks).toString();
      const json = JSON.parse(string || "{}");
      resolve(json);
    });
    req.on("error", reject);
  });
}

export class Response {
  constructor(body = {}, status, headers = { "Content-Type": "application/json" }) {
    this.body = body
    this.status = status
    this.headers = headers
  }
  send(res){
    res.statusCode = this.status
    Object.entries(this.headers).forEach(([header, value]) => {
      res.setHeader(header, value)
    })
    res.end(JSON.stringify(this.body))
  }
}
