import { loginUser } from "../../api/login.js";
import { registerUser } from "../../api/registration.js";

import { createLoginForm } from "./forms/login.js";
import { createRegistrationForm } from "./forms/registration.js";

import { handlerPromise, notify } from "../../main.js";

const notification_time = 2000;

const forms = {
  login: createLoginForm,
  registration: createRegistrationForm,
};
const loginResponses = {
  onSuccess: (json) => {
    const { token } = json;
    localStorage.setItem("token", token);
    notify(
      "message",
      { message: "You are successfully loged in!" },
      notification_time,
    );
  },
  onError: (json) => {
    notify("error", json, notification_time);
  },
};
const registrationResponses = {
  onSuccess: (json) => {
    notify(
      "message",
      { message: "You are successfully registrated!" },
      notification_time,
    );
  },
  onError: (json) => {
    notify("error", json, notification_time);
  },
};
const responsesMapping = {
  login: (login, password) => {
    const promise = loginUser(login, password);
    return handlerPromise(promise, loginResponses);
  },
  registration: (login, password) => {
    const promise = registerUser(login, password);
    return handlerPromise(promise, registrationResponses);
  },
};

export function createFormSection() {
  const $section = document.createElement("section");
  $section.className = "auth-section";
  const $container = document.createElement("div");
  $container.className = "container auth-section__container";

  const $buttonContainer = document.createElement("div");
  $buttonContainer.className = "auth-section__button-container";
  const $regButton = document.createElement("button");
  const $logButton = document.createElement("button");
  $regButton.className = "btn button-black"
  $logButton.className = "btn button-black"
  $regButton.textContent = "registration";
  $logButton.textContent = "login";
  $regButton.dataset.type = "registration";
  $logButton.dataset.type = "login";

  let $form = createForm();

  $buttonContainer.append($regButton, $logButton);
  $buttonContainer.addEventListener("click", (event) => {
    const type = event.target.dataset.type;
    if (!type) {
      return;
    }
    const $newForm = createForm(type);
    $form.replaceWith($newForm);
    $form = $newForm;
  });

  $container.append($buttonContainer, $form);
  $section.append($container);
  return $section;
}

export function createForm(name = "login", defaultName = "login") {
  try {
    const responses = responsesMapping[name];
    const $form = forms[name](responses);
    return $form;
  } catch {
    alert("Ne lomay site!");
  }
}
