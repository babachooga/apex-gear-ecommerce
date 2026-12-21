import * as post from "../POST/postRoutes.js";
import { verifyJWT, createJWT } from "../../JsonWebToken/jwt.js";
import { makeHashAsync, checkHashAsync } from "../../Hash/hash.js";
import { Response } from "../../responces_for_client/Responces/Responce.js";
import { error } from "../../responces_for_client/Errors/error.js";
import {
  loginPasswordScheme,
  PASSWORD_MIN,
  LOGIN_MIN,
} from "../schemes/postSchemes.js";
import { numberScheme } from "../schemes/generalSchemes.js";
import { extractToken } from "../../utilits.js";

async function login(req, body, url) {
  const { login, password } = body;

  const isValidData = loginPasswordScheme.isValidSync({ login, password });
  if (!isValidData) {
    throw new error.ClientError(400, "Invalid data");
  }
  const user = await post.loginUser(login);
  if (!user) {
    throw new error.ClientError(401, "There is no such user");
  }
  const isOwner = await checkHashAsync(password, user.password);
  if (!isOwner) {
    throw new error.ClientError(401, "Wrong password");
  }

  const userData = { id: user.id, role: user.role };
  const jwt = createJWT(userData, process.env.JWT_SECRET);

  return new Response(
    200,
    { token: jwt },
    {
      "Content-Type": "application/json",
    },
  );
}

async function registration(req, body, url) {
  const { login, password } = body;

  const check = loginPasswordScheme.isValidSync({ login, password });
  if (!check) {
    throw new error.ClientError(
      400,
      `Invalid data, login min ${LOGIN_MIN} password min ${PASSWORD_MIN}`,
    );
  }
  const hash = await makeHashAsync(password);

  try {
    const registraition = await post.registerUser(login, hash);
    return new Response(201, registraition);
  } catch (err) {
    throw new error.ClientError(400, `User with login name alredy exists`);
  }
}

async function basket(req, body, url) {
  const token = extractToken(req.headers.authorization);
  const userObject = verifyJWT(token, process.env.JWT_SECRET);
  const productId = +url.pathname.split("/")[2];
  const isValidProductId = numberScheme.isValidSync(productId);

  if (!productId || !isValidProductId) {
    throw new error.ClientError(400, "Product id is invalid");
  }
  if (!userObject) {
    throw new error.ClientError(401, "Authorization failed");
  }
  const responce = await post.addProductToBasket(userObject.id, productId);
  return new Response(200, { ...responce });
}

async function order(req) {
  const token = extractToken(req.headers.authorization);
  const { id } = verifyJWT(token, process.env.JWT_SECRET);

  if (!id) {
    throw new error.ClientError(401, "only authorized users can create orders");
  }
  try {
    const responce = await post.createOrder(id);
    return new Response(200, { ...responce });
  } catch {
    throw new error.ClientError(400, "basket is empty");
  }
}

export const postMapping = {
  login,
  registration,
  basket,
  order,
  unknown: () => {
    return new Response(404);
  },
};
