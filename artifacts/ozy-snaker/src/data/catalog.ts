import type { Product } from "@workspace/api-client-react";
import snapshot from "./catalog.json";

export const ALT_SUFFIX = "Ozy Sneakers, Pundri, Kaithal";

export type CatalogItem = {
  /** URL id: website wale joote ka slug, ya admin se add hue joote ka number. */
  id: string;
  name: string;
  brand: string;
  image: string;
  images?: string[];
  description?: string;
  isNew?: boolean;
};

/** Website ke saath aane wali list — server ke jaagne se pehle bhi turant dikhti hai. */
export const catalogSnapshot: CatalogItem[] = snapshot;

/** Card ke liye chhoti (450px) photo — sirf website ke saath aane wali photos ki hai. */
export function catalogSrcSet(image: string): string | undefined {
  if (!image.startsWith("/catalog/") || !image.endsWith(".webp")) return undefined;
  return `${image.replace(/\.webp$/, "-450.webp")} 450w, ${image} 900w`;
}

type ApiProduct = Product & { slug?: string | null };

function fromApi(product: ApiProduct): CatalogItem {
  const id = product.slug || String(product.id);
  const known = catalogSnapshot.find((item) => item.id === id);
  // Purane DB rows (id 1-4): slug nahi hai aur unki photo website mein behtar hai.
  const legacy = known !== undefined && !product.slug && product.imageUrl.startsWith("/api/assets/");
  return {
    id,
    name: known && product.name.trim() === product.brand ? known.name : product.name,
    brand: product.brand,
    image: legacy ? known.image : product.imageUrl,
    images: legacy ? undefined : product.images,
    description: product.description ?? undefined,
    isNew: product.isNewArrival && !legacy,
  };
}

/**
 * Website ki list + admin panel (database) ko jodta hai.
 * - Database wala version hamesha jeetta hai (client ka edit dikhe).
 * - Jab joote admin mein import ho chuke hon (slug wale rows), tab database hi
 *   poori list hai, isliye admin se delete kiya joota website se bhi hat jata hai.
 */
export function mergeCatalog(products: Product[] | undefined): CatalogItem[] {
  if (!products) return catalogSnapshot;
  const live = (products as ApiProduct[]).map(fromApi).reverse(); // naya pehle
  const imported = (products as ApiProduct[]).some((product) => product.slug);
  if (imported) return live;

  const liveById = new Map(live.map((item) => [item.id, item]));
  const known = new Set(catalogSnapshot.map((item) => item.id));
  return [
    ...live.filter((item) => !known.has(item.id)),
    ...catalogSnapshot.map((item) => liveById.get(item.id) ?? item),
  ];
}
