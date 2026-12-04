export const createListOfElements = (array, callback = (value) => value) => {
  const $list = document.createElement("ul");

  array.forEach((element) => {
    const $result = callback(element);
    const $li = document.createElement("li");
    $li.append($result)
    $list.append($li);
  });

  return $list;
};

export const createLink = (href, text) => {
  const $link = document.createElement("a");
  $link.href = `${href}`;
  $link.innerText = text;
  return $link;
};
