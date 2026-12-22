/**
 * Shared site configuration — canonical base URL, contact links etc.
 * Vercel frontend domain (prototype base), API on Render.
 */

import seoPages from "./seoPages.json";

export const SITE_URL = seoPages.siteUrl;

export const WHATSAPP_NUMBER = "917900051580"; // +91 79000-51580
export const INSTAGRAM_URL = "https://www.instagram.com/ozy_sneakers1223/";
export const YOUTUBE_URL = "https://www.youtube.com/@OzySneakers1223";
export const MAPS_URL = "https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99";

/**
 * Build an absolute canonical URL for a route path.
 * Example: canonicalUrl("/shoes") → "https://ozy-sneakers-frontend.vercel.app/shoes"
 */
export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

/** Ek joote ka WhatsApp link — naam aur page link pehle se likha hua. */
export function whatsappEnquiryUrl(product: { id: string; name: string }): string {
  const text = `Hello Ozy Sneakers! I would like to know the price and available sizes of "${product.name}".\n${canonicalUrl(`/products/${product.id}`)}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
