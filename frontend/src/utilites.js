export async function updataApp(container, sectionCreation) {
  container.innerHTML = "";
  container.append(await sectionCreation);
}

export const createListOfElements = (array, callback = (value) => value) => {
  const $list = document.createElement("ul");

  array.forEach((element) => {
    const $result = callback(element);
    const $li = document.createElement("li");
    $li.append($result);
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

export function parseQuery(queryString) {
  try{
    const array = queryString.split("?")[1].split('&');
    return array.reduce((acc, string) => {
      const [key, value] = string.split("=");
      acc[key] = value;
      return acc;
    }, {});

  }catch{
    return {}
  }
}

export function buildQuery(queryStringObject) {
  const entries = Object.entries(queryStringObject);

  if (entries.length === 0) {
    return "";
  }

  const [param, ...params] = entries;

  const first = `?${param[0]}=${param[1]}`;

  const rest = params.reduce((acc, [key, value]) => {
    acc += `&${key}=${value}`;
    return acc;
  }, "");

  return first + rest;
}

const extractToken = () => {
  return localStorage.getItem("token");
};
const updateToken = (token) => {
  localStorage.setItem("token", token);
};
const deleteToken = () => {
  localStorage.removeItem("token");
};
export const token = { extractToken, updateToken, deleteToken };
