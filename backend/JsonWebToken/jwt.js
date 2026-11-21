import jsonwebtoken from "jsonwebtoken";

export const createJWT = (userData, secret) => {
    return jsonwebtoken.sign(userData, secret);
};

export const verifyJWT = (JWT, secret) => {
    const check = jsonwebtoken.verify(JWT, secret); // Продумать логику функции.
};

