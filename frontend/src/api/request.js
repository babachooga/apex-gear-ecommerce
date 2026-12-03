export const fetchRequest = async (method, path, headers = {}, body) => {
  const url = `http://localhost:7654/${path}`;
  const data = {
    method: `${method}`,
    headers: { "content-type": "application/json", ...headers },
  };

  if (body) {
    return await fetch(url, { ...data, body: `${JSON.stringify(body)}` });
  }
  return await fetch(url, data);
};
