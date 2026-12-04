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

export function createFormSection() {
  const $section = document.createElement("section");
  $section.className = "login-section";
  const $container = document.createElement("div");
  $container.className = "container login-section__container";

  const $form = createLogAndRegForm();

  $section.append($container);
  $container.append($form);

  return $section;
}

export function createLogAndRegForm() {
  const $formContainer = document.createElement("div");
  $formContainer.className = "login-form";

  const $errorContainer = document.createElement("div");

  const showError = createAndPushError($errorContainer);
  const hander = responseHandler(showError, successActions.login);

  let $form = formMapping.login(apiMapping.login, hander);

  const $buttonContainer = document.createElement("div");
  $buttonContainer.className = "auth-button-container";

  const $registrationButton = document.createElement("button");
  $registrationButton.className = "auth-button-switch button";
  $registrationButton.dataset.type = "registration";
  $registrationButton.textContent = "Register";

  const $loginButton = document.createElement("button");
  $loginButton.className = "auth-button-switch button";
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

    $form.replaceWith($newForm);
    $form = $newForm;
  });

  $buttonContainer.append($loginButton, $registrationButton);
  $formContainer.append($buttonContainer, $errorContainer, $form);

  return $formContainer;
}
