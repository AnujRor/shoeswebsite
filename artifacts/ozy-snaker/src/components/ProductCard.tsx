import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { ALT_SUFFIX, catalogSrcSet, type CatalogItem } from "@/data/catalog";
import { WhatsAppButton } from "@/components/WhatsAppButton";

interface ProductCardProps {
  product: CatalogItem;
  className?: string;
  /** Kaale background wale section ke liye safed text. */
  onDark?: boolean;
}

export function ProductCard({ product, className, onDark }: ProductCardProps) {
  return (
    <article className={cn("group flex h-full w-full flex-col", className)}>
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative mb-4 aspect-square overflow-hidden bg-secondary">
          {product.isNew && (
            <span className="absolute left-3 top-3 z-10 bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
              New
            </span>
          )}
          <img
            srcSet={catalogSrcSet(product.image)}
            sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 45vw"
            src={product.image}
            alt={`${product.name} - ${ALT_SUFFIX}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
        <span
          className={cn(
            "text-xs font-semibold ",
            onDark ? "text-white/60" : "text-muted-foreground",
          )}
        >
          {product.brand}
        </span>
        <h3
          className={cn(
            "mt-1 font-display text-base font-bold leading-snug transition-colors group-hover:text-accent sm:text-lg",
            onDark && "text-white",
          )}
        >
          {product.name}
        </h3>
      </Link>
      <WhatsAppButton product={product} className="mt-auto pt-4" />
    </article>
  );
}
