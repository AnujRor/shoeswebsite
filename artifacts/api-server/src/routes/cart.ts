import { Router, type IRouter, type Request, type Response } from "express";
import { and, eq } from "drizzle-orm";
import { db, cartItemsTable, productsTable } from "@workspace/db";
import {
  AddToCartBody,
  UpdateCartItemParams,
  UpdateCartItemBody,
  RemoveCartItemParams,
} from "@workspace/api-zod";
import { getCartSession } from "../middlewares/security";

const router: IRouter = Router();

const MAX_QTY_PER_ITEM = 20;
const EMPTY_CART = { items: [], total: 0, itemCount: 0 };

function isValidQuantity(q: number) {
  return Number.isInteger(q) && q >= 1 && q <= MAX_QTY_PER_ITEM;
}

/** Each visitor has their own cart, keyed by the x-cart-session header. */
function requireSession(req: Request, res: Response): string | null {
  const session = getCartSession(req);
  if (!session) {
    res.status(400).json({ error: "Missing or invalid cart session" });
    return null;
  }
  return session;
}

export async function buildCart(sessionId: string) {
  const items = await db
    .select()
    .from(cartItemsTable)
    .where(eq(cartItemsTable.sessionId, sessionId))
    .orderBy(cartItemsTable.createdAt);
  const formatted = items.map(({ sessionId: _s, ...item }) => ({
    ...item,
    price: parseFloat(item.price),
  }));
  const total = formatted.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = formatted.reduce((sum, item) => sum + item.quantity, 0);
  return { items: formatted, total, itemCount };
}

router.get("/cart", async (req, res): Promise<void> => {
  const session = getCartSession(req);
  if (!session) {
    res.json(EMPTY_CART);
    return;
  }
  res.json(await buildCart(session));
});

router.delete("/cart", async (req, res): Promise<void> => {
  const session = requireSession(req, res);
  if (!session) return;
  await db.delete(cartItemsTable).where(eq(cartItemsTable.sessionId, session));
  res.json(EMPTY_CART);
});

router.post("/cart/items", async (req, res): Promise<void> => {
  const session = requireSession(req, res);
  if (!session) return;
  const parsed = AddToCartBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  if (!isValidQuantity(parsed.data.quantity)) {
    res.status(400).json({ error: `Quantity must be between 1 and ${MAX_QTY_PER_ITEM}` });
    return;
  }

  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, parsed.data.productId));

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  if (!product.inStock) {
    res.status(409).json({ error: "Product is out of stock" });
    return;
  }
  if (product.sizes?.length && !product.sizes.includes(parsed.data.size)) {
    res.status(400).json({ error: "Selected size is not available" });
    return;
  }

  // Same product+size+color already in this visitor's cart → bump quantity
  const existingItems = await db
    .select()
    .from(cartItemsTable)
    .where(
      and(
        eq(cartItemsTable.sessionId, session),
        eq(cartItemsTable.productId, parsed.data.productId),
      ),
    );

  const color = parsed.data.color ?? null;
  const match = existingItems.find((item) => item.size === parsed.data.size && item.color === color);

  if (match) {
    await db
      .update(cartItemsTable)
      .set({ quantity: Math.min(match.quantity + parsed.data.quantity, MAX_QTY_PER_ITEM) })
      .where(eq(cartItemsTable.id, match.id));
  } else {
    await db.insert(cartItemsTable).values({
      sessionId: session,
      productId: parsed.data.productId,
      productName: product.name,
      productImageUrl: product.imageUrl,
      price: String(parseFloat(product.price)),
      size: parsed.data.size,
      color,
      quantity: parsed.data.quantity,
    });
  }

  res.json(await buildCart(session));
});

router.patch("/cart/items/:itemId", async (req, res): Promise<void> => {
  const session = requireSession(req, res);
  if (!session) return;
  const params = UpdateCartItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateCartItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const target = and(eq(cartItemsTable.id, params.data.itemId), eq(cartItemsTable.sessionId, session));

  if (parsed.data.quantity <= 0) {
    await db.delete(cartItemsTable).where(target);
  } else if (!isValidQuantity(parsed.data.quantity)) {
    res.status(400).json({ error: `Quantity must be between 1 and ${MAX_QTY_PER_ITEM}` });
    return;
  } else {
    await db.update(cartItemsTable).set({ quantity: parsed.data.quantity }).where(target);
  }

  res.json(await buildCart(session));
});

router.delete("/cart/items/:itemId", async (req, res): Promise<void> => {
  const session = requireSession(req, res);
  if (!session) return;
  const params = RemoveCartItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  await db
    .delete(cartItemsTable)
    .where(and(eq(cartItemsTable.id, params.data.itemId), eq(cartItemsTable.sessionId, session)));
  res.json(await buildCart(session));
});

export default router;
