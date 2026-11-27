import http from "node:http";
import "dotenv/config";
import { getRoutes } from "./routes/GET/getRoutes.js";
import { postMapping } from "./routes/POST/postMapping.js";
import { readBody } from "./utilits.js";

import { asyncSafeExecutor } from "./responces_for_client/errorCatcher/errorCatcher.js";
import { ServerError, CustomError } from "./responces_for_client/Errors/error.js";

const serverError = new ServerError(500, "Seems like a problem occurred upon perfoming your request. This's error might means that you could enter an invalid data, or the problem is inside the server.");
const asyncExecutor = asyncSafeExecutor(CustomError, serverError);

const BASE_URL = `http://localhost:${process.env.SERVER_PORT}`;

const methodAdapter = {
  POST: async (req, res, url, route) => {
    const body = await readBody(req); //Чтение тела возвращает промич
    const adapterFunc = postMapping[route] ?? postMapping.unknown;
    const respond = await asyncExecutor(adapterFunc, req, body, url);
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
    const adapterFunc = getRoutes[route] ?? getRoutes.unknown;
    const respond = await asyncExecutor(adapterFunc, req, url, id);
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
