import { Router, type IRouter } from "express";
import { rateLimit, requireAdmin } from "../middlewares/security";

const router: IRouter = Router();

/** Admin page login: sirf batata hai ki key sahi hai ya nahi. */
router.get(
  "/admin/check",
  rateLimit({ name: "admin-check", windowMs: 15 * 60 * 1000, max: 20 }),
  requireAdmin,
  (_req, res) => {
    res.json({ ok: true });
  },
);

export default router;
