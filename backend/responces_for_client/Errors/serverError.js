import { CustomError } from "./customError.js";

export class ServerError extends CustomError {
  type = "server";
}
