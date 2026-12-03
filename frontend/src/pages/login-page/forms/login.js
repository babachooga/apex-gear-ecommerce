export const createLoginForm = (apiRequest, responseHandler) => {
  const $form = document.createElement("form");

  const $loginInput = document.createElement("input");
  $loginInput.id = "log-login-input";

  const $passwordInput = document.createElement("input");
  $passwordInput.id = "log-password-input";

  const $submitButton = document.createElement("button");
  $submitButton.type = "submit";
  $submitButton.textContent = "Log in";

  $form.append($loginInput, $passwordInput, $submitButton);

  $form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const login = $loginInput.value;
    const password = $passwordInput.value;

    const responce = apiRequest(login, password);
    await responseHandler(responce);
  });

  return $form;
};
