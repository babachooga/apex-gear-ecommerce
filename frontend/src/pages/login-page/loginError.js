export const createLoginError = (type, message) => {
  const $div = document.createElement("div");
  $div.className = "login-page-error";
  const $p = document.createElement("p");
  $p.innerText = `[${type}]: ${message}`;

  $div.append($p);
  return $div;
};

export const createAndPushError = (container) => (apiError) => {
  const { error, message } = apiError;
  container.append(createLoginError(error, message));
};
