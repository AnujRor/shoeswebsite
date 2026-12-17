import { Router, type IRouter } from "express";
import { eq, inArray } from "drizzle-orm";
import { db, ordersTable, productsTable, cartItemsTable } from "@workspace/db";
import {
  CreateOrderBody,
  GetOrderParams,
  ListOrdersResponse,
  CreateOrderResponse,
  GetOrderResponse,
} from "@workspace/api-zod";
import { getCartSession, rateLimit, requireAdmin } from "../middlewares/security";

const router: IRouter = Router();

const MAX_QTY_PER_ITEM = 20;
const MAX_ITEMS = 30;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatOrder(o: typeof ordersTable.$inferSelect) {
  return {
    ...o,
    total: parseFloat(o.total),
    createdAt: o.createdAt.toISOString(),
    items: (o.items as Array<{
      id: number;
      productId: number;
      productName: string;
      price: number;
      size: string;
      color: string | null;
      quantity: number;
    }>),
  };
}

// Orders contain customer name/email/phone/address → admin only.
router.get("/orders", requireAdmin, async (_req, res): Promise<void> => {
  const orders = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
  res.json(ListOrdersResponse.parse(orders.map(formatOrder)));
});

router.post(
  "/orders",
  rateLimit({ name: "orders", windowMs: 15 * 60 * 1000, max: 10 }),
  async (req, res): Promise<void> => {
    const parsed = CreateOrderBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }
    const data = parsed.data;

    const name = data.customerName.trim();
    const email = data.customerEmail.trim();
    const phone = data.customerPhone.trim();
    const address = data.address.trim();
    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: "Invalid name" });
      return;
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 200) {
      res.status(400).json({ error: "Invalid email" });
      return;
    }
    if (phone.replace(/\D/g, "").length < 10 || phone.length > 20) {
      res.status(400).json({ error: "Invalid phone number" });
      return;
    }
    if (address.length < 5 || address.length > 500) {
      res.status(400).json({ error: "Invalid address" });
      return;
    }
    if (data.items.length === 0 || data.items.length > MAX_ITEMS) {
      res.status(400).json({ error: "Order must contain items" });
      return;
    }
    if (data.items.some((i) => !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > MAX_QTY_PER_ITEM)) {
      res.status(400).json({ error: `Quantity must be between 1 and ${MAX_QTY_PER_ITEM}` });
      return;
    }

    // Never trust prices from the browser — read them from the database.
    const productIds = [...new Set(data.items.map((i) => i.productId))];
    const products = await db.select().from(productsTable).where(inArray(productsTable.id, productIds));
    const byId = new Map(products.map((p) => [p.id, p]));
    const missing = productIds.filter((id) => !byId.has(id));
    if (missing.length) {
      res.status(400).json({ error: `Unknown product(s): ${missing.join(", ")}` });
      return;
    }

    const orderItems = data.items.map((item, index) => {
      const product = byId.get(item.productId)!;
      return {
        id: index + 1,
        productId: item.productId,
        productName: product.name,
        price: parseFloat(product.price),
        size: item.size,
        color: item.color ?? null,
        quantity: item.quantity,
      };
    });
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const [order] = await db
      .insert(ordersTable)
      .values({
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        address,
        notes: data.notes?.trim().slice(0, 1000) || null,
        items: orderItems,
        total: total.toFixed(2),
        status: "pending",
      })
      .returning();

    // Order placed → empty this visitor's cart.
    const session = getCartSession(req);
    if (session) {
      await db.delete(cartItemsTable).where(eq(cartItemsTable.sessionId, session));
    }

    res.status(201).json(CreateOrderResponse.parse(formatOrder(order)));
  },
);

router.get("/orders/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = GetOrderParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, params.data.id));
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json(GetOrderResponse.parse(formatOrder(order)));
});

export default router;
