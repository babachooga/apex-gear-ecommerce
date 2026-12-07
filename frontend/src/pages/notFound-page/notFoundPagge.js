export function notFoundPage() {
  const $section = document.createElement("section");

  const $title = document.createElement("h1");
  $title.textContent = "404 — Страница не найдена";

  const $description = document.createElement("p");
  $description.textContent = "К сожалению, запрашиваемая страница не существует или была удалена.";

  $section.append($title, $description);

  return $section;
}
