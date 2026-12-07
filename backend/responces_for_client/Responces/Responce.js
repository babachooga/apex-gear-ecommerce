export class Response {
  constructor(status, body = {}, headers = { "Content-Type": "application/json" }) {
    this.body = body;
    this.status = status;
    this.headers = headers;
  }
  send(res) {
    res.statusCode = this.status;
    Object.entries(this.headers).forEach(([header, value]) => {
      res.setHeader(header, value);
    });
    res.end(JSON.stringify(this.body));
  }
}