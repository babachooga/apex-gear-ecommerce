import { Response } from "../utilits.js";
import { pool } from "../server.js";
import { createJWT, verifyJWT } from "../JsonWebToken/jwt.js";
import { makeHash, checkHash, HASH_SALT } from "../Hash/hash.js";

const loginUser = async (login) => {
  const sql = "SELECT * FROM users WHERE login = $1";
  const query = await pool.query(sql, [login]);
  return query.rows[0];
};
const registerNewUser = async (login, password) => {
  // При регистрации пользователя идет проверка на уникальность кортежа login.
  const sql = "INSERT INTO users (login, password) VALUES($1, $2) RETURNING id, login, role, birthday;";
  const query = await pool.query(sql, [login, password]);
  return query.rows[0];
};

export const postRoutes = {
  login: async (req, body) => {
    const { login, password } = body;

    try {
      const user = await loginUser(login); // Здесь промис. забираем объект пользователя из деструкторизированного массива.
      // Если пользователя не существует, отправляем ответ с ошибкой.
      if (!user) {
        return new Response({ Error: `No such user` }, 401)
     };
      
      if (await checkHash(password, user.password)) {
        const jwt = createJWT({id: user.id, role: user.role}, process.env.JWT_SECRET); // При успехе создаем jwt токен для дальнейшей авторизации на сайте.
        return new Response({}, 200, { Token: jwt }); // Отправляем пустое тело, в заголовек Token прикрепляем новый jwt токен.
      } else {
        return new Response({ Error: "Wrong password" }, 401);
      }

    } catch (error) {
      return new Response({ Error: "Invalid data for log in" }, 401);
    }
  },
  registration: async (req, body) => {
    const { login, password } = body;
    try {
      const hashPassword = await makeHash(password, HASH_SALT); // создаем хэш из пороля пользователя, передаем резульат ниже в регистрацию.
      const registerRequest = await registerNewUser(login, hashPassword); //Нужно сделать проверку для существования login в базе данных.
      return new Response({ user: registerRequest }, 201); //В ответ отправляем данные нового пользователя. В будующем нужно подумать о создании токена сразу на этом месте.
    } catch (error) {
      return new Response({ Error: "Invalid data for user creation" }, 401);
    }
  },
  unknown: async () => {
    return new Response({ Error: "no such route for this method" }, 404);
  },
};
