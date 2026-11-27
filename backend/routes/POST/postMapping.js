import * as post from "../POST/postRoutes.js";
import { verifyJWT, createJWT } from "../../JsonWebToken/jwt.js";
import { makeHashAsync, checkHash } from "../../Hash/hash.js";
import { Response } from "../../responces_for_client/Responces/Responce.js"
import * as err from "../../responces_for_client/Errors/error.js";
import { errorChatcher } from "../../responces_for_client/errorCatcher/errorCatcher.js";
import { loginPasswordScheme, numberScheme, PASSWORD_MIN, LOGIN_MIN } from "./postSchemes.js";
import { extractToken } from "../../utilits.js";

const catcher = errorChatcher(err.CustomError, new err.ServerError(500, "Seems like a problem occurred upon perfoming your request. This's error might means that you could enter an invalid data, or the problem is inside the server."))

const login = async (req, body, url) => {
  const { login, password } = body;

  try {
    const isValidData = loginPasswordScheme.isValidSync({ login, password });
    if (!isValidData) {
      throw new err.ClientError(400, "Invalid data");
    }

    const user = await post.loginUser(login);
    const isOwner = checkHash(password, user.password);

    if (isOwner) {
      const userData = { id: user.id, role: user.role };
      const jwt = createJWT(userData, process.env.JWT_SECRET);

      return new Response(200,{},{
          "Content-Type": "application/json",
          Token: `${jwt}`});
    } else {
      throw new err.ClientError(401);
    }

  } catch (error) {
    const responce = catcher(error)
    return new Response(responce.status,responce.body,responce.headers);
  }
};

const registration = async (req, body, url) => {
  const { login, password } = body;

  try {
    const check = loginPasswordScheme.isValidSync({ login, password });
    if (!check) {
      throw new err.ClientError(400, `Invalid data, login min ${LOGIN_MIN} password min ${PASSWORD_MIN}`);
    }
    const hash = await makeHashAsync(password)
    const registraition = await post.registerUser(login, hash);
    return new Response(201, registraition);
  } catch (error) {
    if(error.code === "23505"){
      return new Response(409, "Such user alredy exists");
    }
    const responce = catcher(error)
    return new Response(responce.status,responce.body,responce.headers);
  }
};

const basket = async (req, body, url) => {
  const token = extractToken(req.headers.authorization);
  const userObject = verifyJWT(token, process.env.JWT_SECRET);
  const productId = +url.pathname.split("/")[2];
  const isValidProductId = numberScheme.isValidSync(productId);

  try {
    if(!productId || !isValidProductId){
      throw new err.ClientError(400, "Product id is invalid");
    }
    if(!userObject){
      throw new err.ClientError(401, "Authorization failed");
    }

    const responce = await post.addProductToBasket(userObject.id, productId);
    return new Response(200, { ...responce });
    
  }catch (error) {
    const responce = catcher(error)
    return new Response(responce.status,responce.body,responce.headers);
  }
};

export const postMapping = {
  login,
  registration,
  basket,
  unknown: () => {
    return new Response(404);
  },
};
