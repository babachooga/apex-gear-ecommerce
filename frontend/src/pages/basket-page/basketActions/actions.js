import { handlerPromise, notify } from "../../../main.js";
import { token } from "../../../utilites.js";
import { updateProductQuantity } from "../../../api/updateProductQuantity.js";

const message_time = 500;

const onSuccessAdd = (json) => {
  notify("message", { message: "added" }, message_time);
};
const onSuccessRemove = (json) => {
  notify("message", { message: "removed" }, message_time);
};
const onSuccessDelete = (json) => {
  notify("message", { message: "deleted" }, message_time);
};
const onError = (json) => {
  notify("error", json, message_time);
};

export const addProduct = async (productId, quantity) => {
  const jwtToken = token.extractToken();
  const promise = updateProductQuantity(jwtToken, productId, quantity);

  return await handlerPromise(promise, { onSuccess: onSuccessAdd, onError });
};

export const removeProduct = async (productId, quantity) => {
  const jwtToken = token.extractToken();
  const promise = updateProductQuantity(jwtToken, productId, quantity);

  return await handlerPromise(promise, { onSuccess: onSuccessRemove, onError });
};

export const deleteProduct = async (productId, quantity) => {
  const jwtToken = token.extractToken();
  const promise = updateProductQuantity(jwtToken, productId, quantity);

  return await handlerPromise(promise, { onSuccess: onSuccessDelete, onError });
};

export const basketActions = { addProduct, removeProduct, deleteProduct };
