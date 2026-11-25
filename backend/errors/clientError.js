import { CustomError } from "./customError.js";

export class ClientError extends CustomError{
    #type = "client"
}