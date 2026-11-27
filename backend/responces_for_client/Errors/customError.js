export class CustomError extends Error {
  constructor(status, message, headers = { "Content-Type": "application/json" }) {
    super(message);
    this.status = status;
    this.headers = headers;
  }
  report(){
    return {
      status: this.status,
      body: {
        error: this.type,
        message: this.message,
      },
      headers: this.headers,
    }
  }
}


