import http from "node:http";
import "dotenv/config";
import { getRoutes } from "./routes/GET/getRoutes.js";
import { postMapping } from "./routes/POST/postMapping.js";

import { readBody } from "./utilits.js";

const BASE_URL = `http://localhost:${process.env.SERVER_PORT}`;

const methodAdapter = {
  POST: async (req, res, url, route) => {
    const body = await readBody(req); //Чтение тела возвращает промич
    const adapter = postMapping[route] ?? postMapping.unknown;
    const respond = await adapter(req, body, url);
    respond.send(res);
  },
  // PATCH: async (req, res, url, route) => {
  //   const body = await readBody(req);
  //   const adapter = patchRoutes[route] ?? patchRoutes.unknown;
  //   const respond = await adapter(req, body, url);
  //   respond.send(res);
  // },
  GET: async (req, res, url, route) => {
    const [_, __, id] = url.pathname.split("/");
    const adapter = getRoutes[route] ?? getRoutes.unknown;
    const respond = await adapter(req, url, id);
    respond.send(res);
  },
  UNKNOWN: async (req, res, url, route) => {
    res.statusCode = 405;
    res.end("Method not allowed");
  },
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, BASE_URL);
  const [_, route] = url.pathname.split("/");
  const handlerFn = methodAdapter[req.method] ?? methodAdapter.UNKNOWN;
  handlerFn(req, res, url, route);
});
server.listen(process.env.SERVER_PORT);
