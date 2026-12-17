import { Router, type IRouter } from "express";
import { count } from "drizzle-orm";
import { db, productsTable, ordersTable, categoriesTable, brandsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/store/stats", async (_req, res): Promise<void> => {
  const [products, [orderCount], categories, brands] = await Promise.all([
    db.select().from(productsTable),
    db.select({ value: count() }).from(ordersTable),
    db.select().from(categoriesTable),
    db.select().from(brandsTable),
  ]);

  res.json({
    totalProducts: products.length,
    totalOrders: orderCount?.value ?? 0,
    totalBrands: brands.length,
    totalCategories: categories.length,
    featuredCount: products.filter((p) => p.isFeatured).length,
    newArrivalsCount: products.filter((p) => p.isNewArrival).length,
    // recentOrders intentionally omitted: this endpoint is public and orders
    // contain customer personal data (name, email, phone, address).
  });
});

export default router;
