export const createMessageNotification = ({ message }) => {
  const $notification = document.createElement("div");
  $notification.className = "notification notification-success";

  const $notificationContainer = document.createElement("div");
  $notificationContainer.className =
    "notification__container notification__container-success";

  const $imageWrapper = document.createElement("div");
  $imageWrapper.className = "notification__image-wrapper";

  const $image = document.createElement("img");
  $image.className = "notification__icon icon";
  $image.src = "./src/images/notification/success.svg";

  const $text = document.createElement("p");
  $text.className = "notification__text";
  $text.textContent = message;

  $imageWrapper.append($image);
  $notificationContainer.append($imageWrapper, $text);
  $notification.append($notificationContainer);

  return $notification;
};

export const createErrorNotification = ({ error, message }) => {
  const $notification = document.createElement("div");
  $notification.className = "notification notification-error";

  const $notificationContainer = document.createElement("div");
  $notificationContainer.className = "notification__container notification__container-error";

  const $imageWrapper = document.createElement("div");
  $imageWrapper.className = "notification__image-wrapper";

  const $image = document.createElement("img");
  $image.className = "notification__icon icon";
  $image.src = "./src/images/notification/error.svg";

  const $tittle = document.createElement("p");
  $tittle.className = "notification__tittle";
  $tittle.textContent = error;
  const $text = document.createElement("p");
  $text.className = "notification__text";
  $text.textContent = message;

  $imageWrapper.append($image);
  $notificationContainer.append($imageWrapper, $tittle, $text);
  $notification.append($notificationContainer);

  return $notification;
};

const notifications = {
  message: createMessageNotification,
  error: createErrorNotification,
};

export const createNotification =
  (container) =>
  (type = "message", messageObject = {}, time = null) => {
    const $message = notifications[type](messageObject);
    container.append($message);
    if (time) {
      setTimeout(() => $message.remove(), time);
    }
  };
