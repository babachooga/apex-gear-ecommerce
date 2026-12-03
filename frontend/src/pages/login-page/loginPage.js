import { loginUser } from "../../api/login.js";
import { registerUser } from "../../api/registration.js";

import { createLoginForm } from "./forms/login.js";
import { createRegistrationForm } from "./forms/registration.js";

import { responseHandler } from "../../apiResponseHander/apiResponseHander.js";
import { createAndPushError } from "./loginError.js";

const formMapping = {
  login: createLoginForm,
  registration: createRegistrationForm,
};
const apiMapping = {
  login: loginUser,
  registration: registerUser,
};
const successActions = {
  login: (json) => {
    const { token } = json;
    localStorage.setItem("token", token);
    alert("You are loged in! Token setted");
  },
  registration: (json) => {
    alert("You are successfully registrated! Proceed to login form.");
  },
};

export function createLoginPage() {
  const $title = document.createElement("h1");
  $title.textContent = "Login page";
  const $formContainer = document.createElement("div");
  $formContainer.className = "login-form__container";
  const $errorContainer = document.createElement("div");

  const showError = createAndPushError($errorContainer);
  const hander = responseHandler(showError, successActions.login);

  let $form = formMapping.login(apiMapping.login, hander);

  const $registrationButton = document.createElement("button");
  $registrationButton.dataset.type = "registration";
  $registrationButton.textContent = "Register";
  const $loginButton = document.createElement("button");
  $loginButton.dataset.type = "login";
  $loginButton.textContent = "Log in";

  $formContainer.addEventListener("click", (event) => {
    $errorContainer.innerHTML = "";
    const typeForm = event.target.dataset.type;
    if (!typeForm) {
      return;
    }

    const apiForm = apiMapping[typeForm];
    const successAction = successActions[typeForm];

    const newResponceHander = responseHandler(showError, successAction);
    const $newForm = formMapping[typeForm](apiForm, newResponceHander);

    $form.replaceWith($newForm)
    $form = $newForm
  });

  $formContainer.append(
    $title,
    $errorContainer,
    $form,
    $registrationButton,
    $loginButton,
  );

  return $formContainer;
}
