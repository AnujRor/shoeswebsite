import { Link } from "wouter";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { canonicalUrl, SITE_URL } from "@/data/siteConfig";
import { ALT_SUFFIX, catalogSrcSet } from "@/data/catalog";
import { useCatalog } from "@/hooks/use-catalog";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function ProductDetail({ params }: { params: { id: string } }) {
  const { items, isLoading } = useCatalog();
  const product = items.find((item) => item.id === params.id);
  const [selected, setSelected] = useState<{ id: string; image: string } | null>(null);

  if (!product && isLoading) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-20">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-accent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto min-h-[60vh] px-4 py-20 text-center">
        <Helmet>
          <title>Joota nahi mila – Ozy Sneakers</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <h1 className="mb-4 font-display text-3xl font-bold uppercase">Ye joota ab list mein nahi hai</h1>
        <Link href="/shoes" className="font-bold text-accent hover:underline">
          Poora collection dekhein
        </Link>
      </div>
    );
  }

  const images = [...new Set([product.image, ...(product.images ?? [])])];
  const activeImage = selected?.id === product.id ? selected.image : product.image;
  const related = items
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.brand === product.brand) - Number(a.brand === product.brand))
    .slice(0, 4);

  const title = `${product.name} | Ozy Sneakers Pundri Kaithal`;
  const description = `${product.name} – Ozy Sneakers, Pundri (Kaithal). Price aur size WhatsApp par poochein ya dukaan par aakar try karein.`;
  const url = canonicalUrl(`/products/${product.id}`);
  const ogImage = product.image.startsWith("http") ? product.image : `${SITE_URL}${product.image}`;

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-16">
      <Helmet>
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <meta name="keywords" content={`${product.name}, ${product.brand} shoes Kaithal, shoe shop Pundri Kaithal, Ozy Sneakers`} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": canonicalUrl("/") },
              { "@type": "ListItem", "position": 2, "name": "Collection", "item": canonicalUrl("/shoes") },
              { "@type": "ListItem", "position": 3, "name": product.name, "item": url },
            ],
          })}
        </script>
      </Helmet>

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-4 w-4 shrink-0" />
        <Link href="/shoes" className="transition-colors hover:text-primary">Collection</Link>
        <ChevronRight className="h-4 w-4 shrink-0" />
        <span className="truncate text-primary">{product.name}</span>
      </nav>

      <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
        {/* Images */}
        <div className="flex flex-col gap-4 lg:w-1/2">
          <div className="relative aspect-square overflow-hidden bg-secondary/30">
            {product.isNew && (
              <span className="absolute left-4 top-4 z-10 bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                New Arrival
              </span>
            )}
            <img
              srcSet={catalogSrcSet(activeImage)}
              sizes="(min-width: 1024px) 600px, 100vw"
              src={activeImage}
              fetchPriority="high"
              alt={`${product.name} - ${ALT_SUFFIX}`}
              className="h-full w-full object-cover"
              width={900}
              height={900}
              decoding="async"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelected({ id: product.id, image })}
                  aria-label={`Photo ${index + 1} dekhein`}
                  className={`aspect-square overflow-hidden border-2 transition-colors ${image === activeImage ? "border-primary" : "border-transparent hover:border-border"}`}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col lg:w-1/2 lg:pt-4">
          <span className="mb-2 text-sm font-bold uppercase tracking-widest text-accent">{product.brand}</span>
          <h1 className="mb-6 font-display text-2xl font-black uppercase italic tracking-tight break-words sm:text-4xl lg:text-3xl xl:text-4xl">
            {product.name}
          </h1>
          <p className="mb-8 leading-relaxed text-muted-foreground">
            {product.description ||
              "Message us on WhatsApp for price, size and stock. You can also visit our Pundri shop and try the pair on."}
          </p>

          <WhatsAppButton product={product} size="lg" />
          <a
            href="tel:+917900051580"
            className="mt-3 flex min-h-14 items-center justify-center border border-primary px-6 py-3 font-bold transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            Call karein: +91 79000-51580
          </a>

          <dl className="mt-10 space-y-4 border-t border-border pt-8 text-sm">
            <div>
              <dt className="font-bold uppercase tracking-wider">Dukaan</dt>
              <dd className="mt-1 text-muted-foreground">
                Gaushala Market (Jashan Complex), Habri Road, Pundri, Haryana 136026
              </dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider">Timing</dt>
              <dd className="mt-1 text-muted-foreground">Roz subah 8:00 se raat 8:30 baje tak</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related */}
      <section className="mt-20 border-t border-border pt-12 md:mt-28">
        <h2 className="mb-8 font-display text-2xl font-black uppercase italic tracking-tight sm:text-4xl">
          Ye bhi <span className="text-accent">dekhein</span>
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
