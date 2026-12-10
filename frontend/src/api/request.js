export const fetchRequest = async (method, path = "", headers = {}, body = null) => {
  const url = `http://localhost:7654${path}`;

  const data = {
    method: method,
    headers: { ...headers },
    body: body ? JSON.stringify(body) : null
  };

  return fetch(url, data);
};