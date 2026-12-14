import http from "node:http";
import "dotenv/config";
import { getRoutes } from "./routes/GET/getMapping.js";
import { postMapping } from "./routes/POST/postMapping.js";
import { patchMapping } from "./routes/PATCH/patchMapping.js";
import { readBody } from "./utilits.js";

import { error } from "./responces_for_client/Errors/error.js";
import { Response } from "./responces_for_client/Responces/Responce.js";

const BASE_URL = `http://localhost:${process.env.SERVER_PORT}`;

const methodAdapter = {
  POST: async (req, res, url, route) => {
    const body = await readBody(req);
    const adapterFunc = postMapping[route] ?? postMapping.unknown;
    return adapterFunc(req, body, url);
  },
  PATCH: async (req, res, url, route) => {
    const body = await readBody(req);
    const id = url.pathname.split("/")[2];
    const adapterFunc = patchMapping[route] ?? patchMapping.unknown;
    return adapterFunc(req, body, id);
  },
  GET: async (req, res, url, route) => {
    const id = url.pathname.split("/")[2];
    const adapterFunc = getRoutes[route] ?? getRoutes.unknown;
    return adapterFunc(req, url, id);
  },
  OPTIONS: (req, res, url, route) => {
    return new Response(204);
  },
  UNKNOWN: async (req, res, url, route) => {
    return new Response(405, "method is not allowed");
  },
};

const serverError = new error.ServerError(500, "Seems like a problem occurred upon perfoming your request");

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, BASE_URL);
  const [_, route] = url.pathname.split("/");
  const handlerFn = methodAdapter[req.method] ?? methodAdapter.UNKNOWN;
  res.setHeader("Access-Control-Allow-Origin", process.env.FRONTEND);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");

  try {
    const response = await handlerFn(req, res, url, route);
    return response.send(res)
  } catch (err){

    if (err instanceof error.CustomError) {
      const data = err.report();
      const responce = new Response(data.status, data.body, data.headers)
      responce.send(res)
    }else{
      console.error(err)
      const responce = new Response(serverError.status, serverError.body, serverError.headers)
      responce.send(res)
    }
  }
});
server.listen(process.env.SERVER_PORT);
