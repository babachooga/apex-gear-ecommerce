export class CustomError extends Error {
  #type = "custom"
  constructor(status, message, headers = { "Content-Type": "application/json" }) {
    super(message);
    this.status = status;
    this.headers = headers;
  }
}


