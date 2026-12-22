import { Router, type IRouter } from "express";
import { eq, and, gte, lte, ilike, or } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/security";

const router: IRouter = Router();

const SLUG_PATTERN = /^[a-z][a-z0-9-]{1,80}$/;

/** Request body se website slug (optional). Galat ho to undefined. */
function readSlug(body: unknown): string | undefined {
  const slug = (body as { slug?: unknown } | null | undefined)?.slug;
  return typeof slug === "string" && SLUG_PATTERN.test(slug) ? slug : undefined;
}

router.get("/products", async (req, res): Promise<void> => {
  const query = ListProductsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  const { category, brand, search, minPrice, maxPrice, inStock } = query.data;

  const conditions = [];
  if (category) conditions.push(eq(productsTable.category, category));
  if (brand) conditions.push(eq(productsTable.brand, brand));
  if (search) {
    // Escape LIKE wildcards so user input is matched literally
    const term = `%${search.slice(0, 100).replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    conditions.push(or(ilike(productsTable.name, term), ilike(productsTable.description, term)));
  }
  if (minPrice != null) conditions.push(gte(productsTable.price, String(minPrice)));
  if (maxPrice != null) conditions.push(lte(productsTable.price, String(maxPrice)));
  if (inStock != null) conditions.push(eq(productsTable.inStock, inStock));

  const products = await db
    .select()
    .from(productsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(productsTable.createdAt);

  res.json(products.map(formatProduct));
});

router.post("/products", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db.insert(productsTable).values({
    ...parsed.data,
    slug: readSlug(req.body),
    price: String(parsed.data.price),
    originalPrice: parsed.data.originalPrice != null ? String(parsed.data.originalPrice) : null,
  }).onConflictDoNothing({ target: productsTable.slug }).returning();
  if (!product) {
    res.status(409).json({ error: "Ye joota pehle se hai" });
    return;
  }
  res.status(201).json(formatProduct(product));
});

router.get("/products/featured", async (_req, res): Promise<void> => {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.isFeatured, true))
    .orderBy(productsTable.createdAt);
  res.json(products.map(formatProduct));
});

router.get("/products/new-arrivals", async (_req, res): Promise<void> => {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.isNewArrival, true))
    .orderBy(productsTable.createdAt);
  res.json(products.map(formatProduct));
});

router.get("/products/best-sellers", async (_req, res): Promise<void> => {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.isBestSeller, true))
    .orderBy(productsTable.createdAt);
  res.json(products.map(formatProduct));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, params.data.id));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(formatProduct(product));
});

router.patch("/products/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.price != null) updateData.price = String(parsed.data.price);
  if (parsed.data.originalPrice != null) updateData.originalPrice = String(parsed.data.originalPrice);

  const [product] = await db
    .update(productsTable)
    .set(updateData)
    .where(eq(productsTable.id, params.data.id))
    .returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(formatProduct(product));
});

router.delete("/products/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  await db.delete(productsTable).where(eq(productsTable.id, params.data.id));
  res.sendStatus(204);
});

function formatProduct(p: typeof productsTable.$inferSelect) {
  return {
    ...p,
    // Client ka rule: price kabhi public nahi hota, sirf WhatsApp par.
    price: 0,
    originalPrice: null,
    rating: null,
    reviewCount: 0,
    createdAt: p.createdAt.toISOString(),
  };
}

export default router;
