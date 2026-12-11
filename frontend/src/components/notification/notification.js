export const createMessageNotification = ({ message }) => {
  const $notification = document.createElement("div");
  $notification.className = "notification notification-message";

  const $notificationContainer = document.createElement("div");
  $notificationContainer.className = "notification__container notification__container-message";

  const $text = document.createElement("p");
  $text.className = "notification__text";
  $text.textContent = message;

  $notificationContainer.append($text);
  $notification.append($notificationContainer);
  return $notification;
};

export const createErrorNotification = ({ error, message }) => {
  const $notification = document.createElement("div");
  $notification.className = "notification notification-error";

  const $notificationContainer = document.createElement("div");
  $notificationContainer.className = "notification__container notification__container-error";

  const $title = document.createElement("p");
  $title.className = "notification__title";
  $title.textContent = error;

  const $text = document.createElement("p");
  $text.className = "notification__text";
  $text.textContent = message;

  $notificationContainer.append($title, $text);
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
