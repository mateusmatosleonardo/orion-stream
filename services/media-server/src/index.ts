import express from "express";
import { env } from "./env";
import { mountHls } from "./hls";

const app = express();

app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

mountHls(app);

app.listen(env.port, env.host, () => {
  console.log(
    `[media-server] origem HLS em http://localhost:${env.port}/output`,
  );
});
