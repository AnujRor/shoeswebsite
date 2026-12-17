import express, { type Express, type ErrorRequestHandler } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import path from "path";
import { fileURLToPath } from "url";
import router from "./routes";
import { logger } from "./lib/logger";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Root of the pnpm workspace
// In dev (ts-node): __dirname = artifacts/api-server/src → 3 levels up
// In prod (built):  __dirname = artifacts/api-server/dist → 3 levels up
// Either way: artifacts/api-server/{src|dist} → artifacts/api-server → artifacts → workspace root
const ATTACHED_ASSETS_DIR = path.resolve(__dirname, "..", "..", "..", "attached_assets");

const app: Express = express();

// Behind Render / Vercel proxies: use the real client IP for rate limiting.
app.set("trust proxy", true);
app.disable("x-powered-by");

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

// Serve product images from the workspace attached_assets directory
app.use("/api/assets", express.static(ATTACHED_ASSETS_DIR));

app.use("/api", router);

// Unknown API route → JSON 404 (instead of Express's HTML page)
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Any thrown/rejected error in a route → JSON 500, no stack trace to the client
const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  req.log?.error({ err }, "Unhandled API error");
  if (res.headersSent) {
    res.end();
    return;
  }
  const status = typeof err?.status === "number" && err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).json({ error: status === 500 ? "Internal server error" : "Bad request" });
};
app.use(errorHandler);

export default app;
