import { setDefaultResultOrder } from "dns";
setDefaultResultOrder("ipv4first");
import { configDotenv } from "dotenv";
import path from "path";

// Load .env from workspace root without overriding Replit-managed values.
const envFile = configDotenv({
  path: path.resolve(import.meta.dirname, "../../../.env"),
  override: false,
});

// Gmail is intentionally portable with the project: prefer its .env values
// over a same-named Replit Secret, while leaving all other env precedence
// unchanged.
for (const key of ["GMAIL_USER", "GMAIL_APP_PASSWORD"] as const) {
  const value = envFile.parsed?.[key];
  if (value) process.env[key] = value;
}

import app from "./app";
import { logger } from "./lib/logger";
import { pool } from "@workspace/db";

// Idempotent schema upgrade: per-visitor carts (task #66). Safe to run on
// every start; no-op once the column exists.
try {
  await pool.query(
    "ALTER TABLE cart_items ADD COLUMN IF NOT EXISTS session_id text NOT NULL DEFAULT ''",
  );
  await pool.query(
    "CREATE INDEX IF NOT EXISTS cart_items_session_id_idx ON cart_items (session_id)",
  );
} catch (err) {
  logger.error({ err }, "Cart session column migration failed");
}

// On Replit PORT is injected automatically.
// Locally it falls back to 3000.
const port = Number(process.env["PORT"] ?? "3000");

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${process.env["PORT"]}"`);
}

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});
