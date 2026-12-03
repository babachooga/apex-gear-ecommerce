import bcrypt from "bcrypt";
export const HASH_SALT = 10;

const SALT_LIMIT = 20

const randomSalt = (limit) => {
  return Math.floor(Math.random() * limit)
}

export const makeHashAsync = (password) => {
  const salt = randomSalt(SALT_LIMIT)
  return bcrypt.hash(password, salt);
};

export const checkHashAsync = (password, hash) => {
  return bcrypt.compare(password, hash);
};

