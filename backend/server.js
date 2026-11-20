import http from "node:http";
import pg from "pg";

import { postRoutes } from "./postRoutes/postRoutes.js";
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
  POST: async (req, res, url) => {
    const body = readBody(req);
    const [_, route] = url.pathname.split("/");
    const adapter = postRoutes[route] ?? postRoutes.unknown

    const responce = adapter(body, res)
  },
  GET: async (req, res, url) => {},
  UNKNOWN: async (req, res, url) => {
    res.statusCode = 405;
    res.end("Method not allowed");
  },
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, BASE_URL);
  const handlerFn = methodAdapter[req.method] ?? methodAdapter.UNKNOWN;
  respond(req, res, url);
});

server.listen(process.env.SERVER_PORT);
