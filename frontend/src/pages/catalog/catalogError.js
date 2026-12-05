export const catalogError = () => {
const $errorContainer = document.createElement("div");
  $errorContainer.className = "catalog-error__container"
  const $error = document.createElement("div");
  $error.className = "catalog-error"
  $error.innerText = 'Something went wrong...'

  $errorContainer.append($error)
  return $errorContainer
}