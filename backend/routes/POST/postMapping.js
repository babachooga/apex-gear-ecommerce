import * as post from "../POST/postRoutes.js";
import { verifyJWT, createJWT } from "../../JsonWebToken/jwt.js";
import { makeHash, checkHash } from "../../Hash/hash.js";
import { Response } from "../../utilits.js";
import * as err from "../../errors/error.js";
import { loginPasswordSheme } from "./postSchemes.js";

function checkAutotization(authorization) {
  try {
    const [scheme, token] = authorization.split(" ");
    return verifyJWT(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new err.ClientError(401);
  }
}

const logger = (error, instance, defaultClass) => {
  if (error instanceof instance) {
    return error;
  } else {
    console.log(error);
    return new defaultClass(500, error.message);
  }
};

const login = async (req, body) => {
  const { login, password } = body;

  try {
    const isValidData = loginPasswordSheme.isValidSync({ login, password });
    if (!isValidData) {
      throw new err.ClientError(400, "Invalid data");
    }
    // Не тестил, но скорее всего если от клиента прийдет не правильный логин то -
    // в константу users запишется {} а уже затем user.password преобразуется в undefiend.
    // Запрос упадет с ошибкой 500, хотя должен 401, не правильный синтаксис или данные.
    const user = await post.loginUser(login);
    const isOwner = checkHash(password, user.password);

    if (isOwner) {
      const userData = { id: user.id, role: user.role };
      const jwt = createJWT(userData, process.env.JWT_SECRET);

      return new Response(204,{},{
          "Content-Type": "application/json",
          Token: `${jwt}`,
        },
      );
    } else {
      throw new err.ClientError(401);
    }
  } catch (error) {
    const log = logger(error, err.CustomError, err.ServerError);
    return new Response(log.status, log.message);
  }
};

const registration = async (req, body) => {
  const { login, password } = body;

  try {
    const checkPassword = loginPasswordSheme.isValidSync({ login, password });
    if (!checkPassword) {
      throw new err.ClientError(400, "invalid data");
    }

    const registraition = await post.registerUser(login, password);
    return new Response(200, registraition);
  } catch (error) {
    const log = logger(error, err.CustomError, err.ServerError);
    return new Response(log.status, log.message);
  }
};

const basket = async (req, body) => {
  try{
    const userObject = checkAutotization(req.headers.authorization)
    const path = url.pathname.split("/")
    const productId  = path[2]

    const responce = await post.addProductToBasket(userObject.id, productId)
    return new Response(200, responce)
  }catch(error){

  }
};

export const postMapping = {
  login,
  registration,
  basket: async (req, body, url) => {
    try {
      const [bearer, token] = req.headers.authorization.split(" ");
      const [_, __, productId] = url.pathname.split("/");
      const userObject = verifyJWT(token, process.env.JWT_SECRET);

      if (!userObject) {
        return new Response({ Error: "JWT error" }, 401);
      }
      if (!productId) {
        return new Response({ Error: "Product wasnt attach" }, 400);
      }

      const resonce = await post.addProductToBasket(userObject.id, productId);
      return new Response({ ...resonce }, 201);
    } catch (error) {
      return new Response({}, 400); // ответ если пользователь хотел добавить не существующий товар.
    }
  },
  unknown: () => {
    return new Response({}, 404);
  },
};
