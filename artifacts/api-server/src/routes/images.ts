import { randomBytes } from "crypto";
import express, { Router, type IRouter } from "express";
import { pool } from "@workspace/db";
import { requireAdmin } from "../middlewares/security";

const router: IRouter = Router();

/** Asli file type bytes se pehchano — browser ke bheje content-type par bharosa nahi. */
function detectMime(data: Buffer): string | null {
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  return null;
}

// Photos database mein rehti hain: Render free server ki disk har restart par saaf ho jati hai.
router.post(
  "/images",
  requireAdmin,
  express.raw({ type: ["image/jpeg", "image/webp"], limit: "2mb" }),
  async (req, res): Promise<void> => {
    const data: unknown = req.body;
    const mime = Buffer.isBuffer(data) ? detectMime(data) : null;
    if (!mime) {
      res.status(400).json({ error: "Sirf JPG ya WebP photo chalegi" });
      return;
    }
    const id = randomBytes(12).toString("hex");
    await pool.query("INSERT INTO product_images (id, mime, data) VALUES ($1, $2, $3)", [id, mime, data]);
    res.status(201).json({ url: `/api/images/${id}` });
  },
);

router.get("/images/:id", async (req, res): Promise<void> => {
  const id = String(req.params.id);
  if (!/^[a-f0-9]{24}$/.test(id)) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const { rows } = await pool.query<{ mime: string; data: Buffer }>(
    "SELECT mime, data FROM product_images WHERE id = $1",
    [id],
  );
  if (rows.length === 0) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.setHeader("Content-Type", rows[0].mime);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.send(rows[0].data);
});

export default router;
