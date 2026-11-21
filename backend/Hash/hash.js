import bcrypt from "bcrypt";
export const HASH_SALT = 10;

export const makeHash = (password, salt) => {
  return bcrypt.hash(password, salt);
};

export const checkHash = (password, hash) => {
  return bcrypt.compare(password, hash);
};

