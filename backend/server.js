import http from "node:http";
import pg from "pg";
import "dotenv/config";

import { getRoutes } from "./routes/getRoutes.js";
import { postRoutes } from "./routes/postRoutes.js";
import { patchRoutes } from "./routes/patchRoutes.js";

import { readBody } from "./utilits.js";

const BASE_URL = `http://localhost:${process.env.SERVER_PORT}`;

export const pool = new pg.Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: "localhost",
  port: +process.env.DB_PORT,
  database: process.env.DB_NAME,
});

const methodAdapter = {
  POST: async (req, res, url, route) => {
    const body = await readBody(req); //Чтение тела возвращает промич
    const adapter = postRoutes[route] ?? postRoutes.unknown;
    const respond = await adapter(req, body, url);
    respond.send(res);
  },
  PATCH: async (req, res, url, route) => {
    const body = await readBody(req);
    const adapter = patchRoutes[route] ?? postRoutes.unknown;
    const respond = await adapter(req, body, url);
    respond.send(res);
  },
  GET: async (req, res, url, route) => {
    const [_, __, id] = url.pathname.split("/");
    const adapter = getRoutes[route] ?? getRoutes.unknown;
    const respond = await adapter(url, id);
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
