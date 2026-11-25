import bcrypt from "bcrypt";
export const HASH_SALT = 10;

SALT_LIMIT = 20

const randomSalt = (limit) => {
  return Math.floor(Math.random() * limit)
}

export const makeHash = (password) => {
  const salt = randomSalt(SALT_LIMIT)
  return bcrypt.hash(password, salt);
};

export const checkHash = (password, hash) => {
  return bcrypt.compare(password, hash);
};

