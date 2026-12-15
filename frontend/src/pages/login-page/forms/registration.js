export const createRegistrationForm = (callback) => {
  const $form = document.createElement("form");
  $form.className = 'auth-form auth-form--registration'

  const $title = document.createElement("h2")
  $title.className = 'auth-form__title title-bold'
  $title.innerText = "User registration"

  const $titleDescription = document.createElement("span")
  $titleDescription.className = "text-small"
  $titleDescription.textContent = "First time here? Create a new personal account"

  const $loginLabel = document.createElement("label");
  $loginLabel.className = "auth-form__label";
  $loginLabel.innerText = "Login";
  const $loginInput = document.createElement("input");
  $loginInput.id = "reg-login-input";

  const $passwordLabel = document.createElement("label");
  $passwordLabel.className = "auth-form__label";
  $passwordLabel.innerText = "Password";
  const $passwordInput = document.createElement("input");
  $passwordInput.id = "reg-password-input";

  const $submitButton = document.createElement("button");
  $submitButton.className = "btn button-black";
  $submitButton.type = "submit";
  $submitButton.textContent = "Registrate";

  $loginLabel.append($loginInput);
  $passwordLabel.append($passwordInput);
  $form.append($title,$titleDescription, $loginLabel, $passwordLabel, $submitButton);

  $form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const login = $loginInput.value;
    const password = $passwordInput.value;

    await callback(login, password);

    $loginInput.value = ""
    $passwordInput.value = ""
  });

  return $form;
};
