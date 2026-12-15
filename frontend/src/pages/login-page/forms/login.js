export const createLoginForm = (callback) => {
  const $form = document.createElement("form");
  $form.className = 'auth-form auth-form--login'

  const $title = document.createElement("h2")
  $title.className = 'auth-form__title title-bold'
  $title.innerText = "User login"

  const $titleDescription = document.createElement("span")
  $titleDescription.className = "text-small"
  $titleDescription.textContent = "Alredy have an account? We are happy to see you again!"

  const $loginLabel = document.createElement("label");
  $loginLabel.className = "auth-form__label"
  $loginLabel.innerText = "Login"
  const $loginInput = document.createElement("input");
  $loginInput.id = "auth-form__input auth-form__input--login";

  const $passwordLabel = document.createElement("label");
  $passwordLabel.className = "auth-form__label"
  $passwordLabel.innerText = "Password"
  const $passwordInput = document.createElement("input");
  $passwordInput.id = "auth-form__input auth-form__input--password";

  const $submitButton = document.createElement("button");
  $submitButton.className = "btn button-black";
  $submitButton.type = "submit";
  $submitButton.textContent = "Log in";


  $loginLabel.append($loginInput)
  $passwordLabel.append($passwordInput)
  $form.append($title, $titleDescription, $loginLabel, $passwordLabel, $submitButton);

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
