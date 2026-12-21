import { token } from "../../utilites.js";
import { placeOrder } from "../../api/order.js";
import { handlerPromise, notify } from "../../main.js";

const message_time = 4000;

export function openCheckoutModal(totalPrice, onConfirm) {
  const overlay = document.createElement("div");
  overlay.className = "checkout-overlay";

  const modalBox = document.createElement("div");
  modalBox.className = "checkout-box";

  const title = document.createElement("h2");
  title.className = "checkout-box__title";
  title.textContent = "Checkout";

  const summary = document.createElement("div");
  summary.className = "checkout-box__summary";

  const total = document.createElement("p");
  total.className = "checkout-box__total";
  total.textContent = `Total ${totalPrice}`;

  const message = document.createElement("p");
  message.className = "checkout-box__message";

  const actions = document.createElement("div");
  actions.className = "checkout-box__actions";

  const cancelButton = document.createElement("button");
  cancelButton.className = "checkout-box__cancel";
  cancelButton.textContent = "Cancel";

  const confirmButton = document.createElement("button");
  confirmButton.className = "checkout-box__confirm";
  confirmButton.textContent = "Place order";

  overlay.addEventListener("click", async (event) => {
    if (event.target === overlay || event.target === cancelButton) {
      overlay.remove();
    }
    if (event.target === confirmButton) {
      const onSuccess = ({ create_user_order }) => {
        notify("message", { message: `order ${create_user_order} was placed. thank you for your purchase`}, message_time);

        setTimeout(() => {
          overlay.remove()
          onConfirm()
        }, message_time);
      };
      const onError = (json) => {
        notify("error", json, message_time);
      };
      const response = placeOrder(token.extractToken());
      return await handlerPromise(response, { onSuccess, onError });
    }
    return null;
  });

  actions.append(cancelButton, confirmButton);
  modalBox.append(title, summary, total, message, actions);
  overlay.append(modalBox);
  document.body.append(overlay);

  return summary;
}
