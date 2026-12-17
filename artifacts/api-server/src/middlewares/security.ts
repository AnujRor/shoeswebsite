import type { Request, Response, NextFunction, RequestHandler } from "express";
import { timingSafeEqual } from "crypto";

/**
 * Admin-only routes (product create/update/delete, order listing).
 * Requires header `x-admin-key` matching env ADMIN_API_KEY.
 * If ADMIN_API_KEY is not set, these routes are fully locked (403).
 */
export const requireAdmin: RequestHandler = (req, res, next) => {
  const expected = process.env.ADMIN_API_KEY?.trim();
  const given = req.get("x-admin-key")?.trim() ?? "";
  if (!expected) {
    res.status(403).json({ error: "Admin access is disabled" });
    return;
  }
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
};

/**
 * Small in-memory fixed-window rate limiter per client IP.
 * Enough to stop casual abuse of paid APIs (Groq chat, Cartesia TTS, email).
 */
export function rateLimit(options: { windowMs: number; max: number; name: string }): RequestHandler {
  const hits = new Map<string, { count: number; resetAt: number }>();

  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }, options.windowMs).unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip ?? "unknown";
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }
    entry.count += 1;
    if (entry.count > options.max) {
      res.setHeader("Retry-After", Math.ceil((entry.resetAt - now) / 1000));
      res.status(429).json({ error: "Bahut zyada requests. Thodi der baad try karein." });
      return;
    }
    next();
  };
}

const SESSION_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;

/**
 * Per-visitor cart id, sent by the frontend in header `x-cart-session`.
 * Returns null when missing/invalid so routes can reject the request.
 */
export function getCartSession(req: Request): string | null {
  const value = req.get("x-cart-session")?.trim() ?? "";
  return SESSION_PATTERN.test(value) ? value : null;
}
