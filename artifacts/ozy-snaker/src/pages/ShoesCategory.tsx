import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useSearch } from "wouter";
import { SITE_URL, canonicalUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";
import { useCatalog } from "@/hooks/use-catalog";
import { ProductCard } from "@/components/ProductCard";

const ALL = "All";
const NEW = "New Arrivals";

export default function ShoesCategory() {
  const { items } = useCatalog();
  const params = new URLSearchParams(useSearch());
  const [query, setQuery] = useState(params.get("search") ?? "");
  const [filter, setFilter] = useState(params.get("filter") === "new" ? NEW : ALL);

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.brand, (counts.get(item.brand) ?? 0) + 1);
    const brands = [...counts].sort((a, b) => b[1] - a[1]);
    const newCount = items.filter((item) => item.isNew).length;
    return [
      [ALL, items.length] as const,
      ...(newCount > 0 ? [[NEW, newCount] as const] : []),
      ...brands,
    ];
  }, [items]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = items.filter((item) => {
    if (filter === NEW ? !item.isNew : filter !== ALL && item.brand !== filter) return false;
    const text = `${item.name} ${item.brand}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <div className="flex flex-col w-full">
      {/* SEO */}
      <Helmet>
        <title>{seoPages.pages.shoes.title}</title>
        <meta name="title" content={seoPages.pages.shoes.title} />
        <meta name="description" content={seoPages.pages.shoes.description} />
        <meta name="keywords" content="Jordan shoes Kaithal, Nike shoes Kaithal, branded sneakers Kaithal, Louis Vuitton sneakers Kaithal, New Balance shoes Kaithal, Onitsuka Tiger Kaithal, Jordan shoes Pundri, sneakers collection Kaithal" />
        <link rel="canonical" href={canonicalUrl("/shoes")} />
        <meta property="og:title" content={seoPages.pages.shoes.title} />
        <meta property="og:description" content={seoPages.pages.shoes.description} />
        <meta property="og:url" content={`${SITE_URL}/shoes`} />
        <meta property="og:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <meta name="twitter:title" content={seoPages.pages.shoes.title} />
        <meta name="twitter:description" content={seoPages.pages.shoes.description} />
        <meta name="twitter:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
      </Helmet>
      {/* Hero Banner */}
      <section className="relative h-[45vh] min-h-[300px] w-full flex items-end bg-black overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet="/hero-collection-mobile.webp" />
          <img
            src="/hero-desktop.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 z-0 h-full w-full object-cover object-top"
          />
        </picture>
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, black 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.15) 100%)",
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-20 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-accent font-mono font-bold tracking-widest uppercase mb-3 block border-l-4 border-accent pl-4 text-sm">
              Ozy Sneakers
            </span>
            <h1 className="font-display text-[1.85rem] min-[430px]:text-[2.25rem] sm:text-[4rem] md:text-[5rem] font-black uppercase italic text-white leading-[0.85] tracking-tighter">
              Our<br />Collection
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-24 pt-10 md:px-6 md:pt-14">
        {/* Search */}
        <div className="relative mx-auto max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Joota ya brand search karein…"
            aria-label="Joota ya brand search karein"
            className="w-full rounded-none border border-border bg-secondary/30 py-4 pl-12 pr-12 text-base outline-none transition-colors duration-200 placeholder:text-muted-foreground focus:border-accent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Search saaf karein"
              className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Brand filters */}
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {filters.map(([label, count]) => (
            <button
              key={label}
              type="button"
              onClick={() => setFilter(label)}
              aria-pressed={filter === label}
              className={`min-h-11 shrink-0 whitespace-nowrap border px-4 text-sm font-bold transition-colors duration-200 ${
                filter === label
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary"
              }`}
            >
              {label} <span className="ml-1 font-normal opacity-60">{count}</span>
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="py-20 text-center">
            <p className="mb-6 text-muted-foreground">Is search mein koi joota nahi mila.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter(ALL);
              }}
              className="bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-accent"
            >
              Saare joote dekhein
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            {visible.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
