export const createPaginationButton = (number, datasetKey = "page") => {
    const $button = document.createElement("button")
    $button.className = "pagination-button"
    $button.textContent = number
    $button.dataset[datasetKey] = number
    return $button
};

