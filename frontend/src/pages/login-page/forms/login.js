export const createLoginForm = (callback) => {
  const $form = document.createElement("form");

  const $title = document.createElement("h2")
  $title.innerText = "User login"

  const $loginLabel = document.createElement("label");
  $loginLabel.innerText = "Login"
  const $loginInput = document.createElement("input");
  $loginInput.id = "log-login-input";

  const $passwordLabel = document.createElement("label");
  $passwordLabel.innerText = "Password"
  const $passwordInput = document.createElement("input");
  $passwordInput.id = "log-password-input";

  const $submitButton = document.createElement("button");
  $submitButton.type = "submit";
  $submitButton.textContent = "Log in";


  $loginLabel.append($loginInput)
  $passwordLabel.append($passwordInput)
  $form.append($title, $loginLabel, $passwordLabel, $submitButton);

  $form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const login = $loginInput.value;
    const password = $passwordInput.value;

    await callback(login, password);
  });

  return $form;
};
