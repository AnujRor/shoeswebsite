import { useMemo, useRef } from "react";
import { Link } from "wouter";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useCatalog } from "@/hooks/use-catalog";
import { ProductCard } from "@/components/ProductCard";
import { catalogSrcSet, type CatalogItem } from "@/data/catalog";
import { INSTAGRAM_URL, MAPS_URL, SITE_URL, WHATSAPP_NUMBER, canonicalUrl, whatsappEnquiryUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Client ka banner; index.html ise preload karta hai
const HERO_DESKTOP = "/hero-desktop.webp";
const HERO_MOBILE = "/hero-mobile.webp";
const FEATURED_ID = "onitsuka-mexico-66-yellow";

/** Google Map iframe tabhi load hota hai jab user us section ke paas scroll kare. */
function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "200px 0px" });
  return (
    <div ref={ref} className="w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden bg-neutral-100">
      {near && (
        <iframe
          src="https://maps.google.com/maps?q=29.7636154,76.5649948&z=16&hl=en&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ozy Sneakers Shop Location"
        />
      )}
    </div>
  );
}

const frequentlyAskedQuestions = [
  {
    question: "Kaithal mein best shoes shop kaun si hai?",
    answer: "Ozy Sneakers Kaithal district ki ek popular shoes shop hai jo Pundri (Habri Road, Gaushala Market) mein hai. Kaithal city, Cheeka, Kalayat aur aas-paas ke customers yahan sports shoes, running shoes, casual aur branded sneakers try karke kharidte hain.",
  },
  {
    question: "Pundri mein best sneakers shop kaun si hai?",
    answer: "Ozy Sneakers Pundri, Haryana ki ek popular sneaker shop hai. Yahan latest designs, alag-alag sizes aur budget wale rates mein sneakers milte hain. Aap shop par aakar khud pehen kar check kar sakte ho.",
  },
  {
    question: "Pundri mein sneakers kahan milte hain?",
    answer: "Pundri mein sneakers ke liye Ozy Sneakers aa sakte ho. Shop ka address Gaushala Market (Jashan Complex), Habri Road, Pundri, Haryana 136026 hai. Website par collection dekhein aur apni pasand ka sneaker shop par try kar sakte ho.",
  },
  {
    question: "Pundri mein sasti aur achhi quality ke shoes kahan milenge?",
    answer: "Ozy Sneakers mein budget-friendly options mein achhi quality ke shoes aur sneakers mil sakte hain. Quality aur price dono ka dhyan rakha jata hai, taaki aapko apne budget mein achha pair mil sake.",
  },
  {
    question: "Pundri mein ladkon ke liye stylish sneakers kahan se kharidein?",
    answer: "Ozy Sneakers mein ladkon ke liye casual, sports aur trending sneakers ka collection hai. Website par photos dekhein, WhatsApp par poochhein ya shop par aakar pair try karein.",
  },
  {
    question: "Kya Pundri mein ladies ya kids ke sneakers milte hain?",
    answer: "Nahi, Ozy Sneakers par ladies ya kids ke sneakers available nahi hain.",
  },
  {
    question: "Ozy Sneakers Pundri ki timing kya hai?",
    answer: "Ozy Sneakers subah 8:00 baje se raat 8:30 baje tak khula rehta hai. Sunday ya kisi holiday par visiting se pehle +91 79000-51580 ya +91 90534-74158 par call karke confirm kar sakte ho.",
  },
  {
    question: "Kya Pundri mein sneakers ki home delivery milti hai?",
    answer: "Haan, Pundri aur aas-paas ke nearby areas mein home delivery ki ja sakti hai. Delivery availability aur charges ke liye +91 79000-51580 par WhatsApp ya phone karein.",
  },
  {
    question: "Pundri mein original sneakers kahan milte hain?",
    answer: "Ozy Sneakers par sneakers dekh kar aur pehan kar hi kharid sakte ho, isse quality aur fit ki tension kam rehti hai.",
  },
];

/** Har brand ka pehla joota aur kitne design hain, sabse zyada design wala pehle. */
function groupBrands(items: CatalogItem[]) {
  const brands = new Map<string, { name: string; image: string; count: number }>();
  for (const item of items) {
    const known = brands.get(item.brand);
    if (known) known.count += 1;
    else brands.set(item.brand, { name: item.brand, image: item.image, count: 1 });
  }
  return [...brands.values()].sort((a, b) => b.count - a.count).slice(0, 6);
}

export default function Home() {
  const { items } = useCatalog();
  const marked = items.filter((item) => item.isNew);
  const newArrivals = (marked.length > 0 ? marked : items).slice(0, 8);
  const brands = useMemo(() => groupBrands(items), [items]);
  const featured = items.find((item) => item.id === FEATURED_ID);

  return (
    <div className="flex w-full flex-col">
      {/* SEO */}
      <Helmet>
        <title>{seoPages.pages.home.title}</title>
        <meta name="title" content={seoPages.pages.home.title} />
        <meta name="description" content={seoPages.pages.home.description} />
        <meta name="keywords" content="shoes shop in Kaithal, best shoes shop in Kaithal, sneaker shop Kaithal, shoes shop near me, shoes shop Pundri, juta dukan Kaithal, joote ki dukan Pundri, sports shoes Kaithal, branded shoes Kaithal, Nike shoes Kaithal, running shoes Kaithal, sasti shoes Kaithal" />
        <link rel="canonical" href={canonicalUrl("/")} />
        <meta property="og:title" content={seoPages.pages.home.title} />
        <meta property="og:description" content={seoPages.pages.home.description} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <meta name="twitter:title" content={seoPages.pages.home.title} />
        <meta name="twitter:description" content={seoPages.pages.home.description} />
        <meta name="twitter:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ShoeStore",
            "name": "Ozy Sneakers",
            "image": "https://ozy-sneakers-frontend.vercel.app/og-image.webp",
            "url": "https://ozy-sneakers-frontend.vercel.app",
            "telephone": "+91-79000-51580",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Gaushala Market, Jashan Complex, Habri Road",
              "addressLocality": "Pundri",
              "addressRegion": "Haryana",
              "postalCode": "136026",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 29.7636154,
              "longitude": 76.5649948
            },
            "hasMap": "https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99",
            "areaServed": [
              { "@type": "City", "name": "Kaithal" },
              { "@type": "City", "name": "Pundri" },
              { "@type": "City", "name": "Cheeka" },
              { "@type": "City", "name": "Kalayat" },
              { "@type": "City", "name": "Rajound" },
              { "@type": "City", "name": "Siwan" },
              { "@type": "City", "name": "Guhla" },
              { "@type": "AdministrativeArea", "name": "Kaithal district, Haryana" }
            ],
            "sameAs": [
              INSTAGRAM_URL,
              "https://www.youtube.com/@OzySneakers1223"
            ],
            "description": "Ozy Sneakers is a men's shoes shop in Pundri, Kaithal district, Haryana, serving customers from Kaithal city and nearby towns, offering sports shoes, running shoes, casual sneakers, sandals and branded sneaker styles.",
            "openingHours": ["Mo-Su 08:00-20:30"]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Ozy Sneakers",
            "url": "https://ozy-sneakers-frontend.vercel.app",
            "logo": "https://ozy-sneakers-frontend.vercel.app/og-image.webp",
            "sameAs": [
              INSTAGRAM_URL,
              "https://www.youtube.com/@OzySneakers1223"
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Ozy Sneakers",
            "url": "https://ozy-sneakers-frontend.vercel.app",
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://ozy-sneakers-frontend.vercel.app/shoes?search={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": frequentlyAskedQuestions.map((item) => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer,
              },
            })),
          })}
        </script>
      </Helmet>

      {/* Hero: dukaan ka apna banner poora dikhta hai, heading uske neeche */}
      <section className="bg-black text-white">
        <picture>
          <source media="(max-width: 767px)" srcSet={HERO_MOBILE} />
          <img
            src={HERO_DESKTOP}
            alt="Ozy Sneakers Footwear, Pundri, Kaithal: WhatsApp 79000-51580 and 90534-74158"
            fetchPriority="high"
            className="aspect-[862/1400] w-full object-cover object-[50%_57%] md:aspect-[2.25] md:object-[50%_36%]"
          />
        </picture>
        <div className="container mx-auto flex flex-col gap-7 px-4 pb-12 pt-7 md:px-6 md:pb-14 md:pt-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-[2.6rem] leading-[1] sm:text-5xl lg:text-6xl">Your next pair is in Pundri.</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Sports shoes and sneakers at Ozy Sneakers. Pick a design here, try it on at the shop.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/shoes"
              className="inline-flex min-h-14 items-center justify-center bg-accent px-8 font-bold text-white transition-colors hover:bg-white hover:text-black"
            >
              See all {items.length} designs
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-14 items-center justify-center border border-white/60 px-8 font-bold transition-colors hover:bg-white hover:text-black sm:inline-flex"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* New in */}
      <section className="container mx-auto px-4 py-20 md:px-6 md:py-32">
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <h2 className="text-4xl md:text-6xl">New in the shop</h2>
          <Link href="/shoes" className="hidden shrink-0 items-center gap-2 border-b-2 border-current pb-1 font-bold transition-colors hover:text-accent md:flex">
            See all <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link href="/shoes" className="mt-10 flex min-h-14 items-center justify-center border-2 border-black font-bold md:hidden">
          See all {items.length} designs
        </Link>
      </section>

      {/* Ek joota, poori patti */}
      {featured && (
        <section className="bg-[#f6b21b] text-black">
          <div className="grid md:grid-cols-2">
            <img
              src={featured.image}
              alt={`${featured.name} at Ozy Sneakers, Pundri`}
              loading="lazy"
              decoding="async"
              width={715}
              height={715}
              className="h-[340px] w-full object-cover md:order-2 md:h-[620px]"
            />
            <div className="flex flex-col justify-center px-4 py-14 md:px-6 lg:pl-[max(1.5rem,calc((100vw-1536px)/2+1.5rem))] lg:pr-16">
              <h2 className="max-w-[9em] text-5xl leading-[1] lg:text-7xl">Hard to miss in yellow.</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed">
                The {featured.name}. Come and try it on, or ask us about it on WhatsApp first.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <a
                  href={whatsappEnquiryUrl(featured)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center bg-black px-8 font-bold text-white transition-colors hover:bg-white hover:text-black"
                >
                  Ask Price on WhatsApp
                </a>
                <Link href={`/products/${featured.id}`} className="inline-flex min-h-14 items-center justify-center border-2 border-black px-8 font-bold transition-colors hover:bg-black hover:text-white">
                  See this pair
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Brands */}
      <section className="container mx-auto px-4 py-20 md:px-6 md:py-32">
        <h2 className="mb-10 text-4xl md:mb-14 md:text-6xl">Shop by brand</h2>
        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/shoes?search=${encodeURIComponent(brand.name)}`}
              className="group relative block h-52 overflow-hidden bg-black text-white sm:h-72 lg:h-[380px]"
            >
              <img
                srcSet={catalogSrcSet(brand.image)}
                sizes="(min-width: 1024px) 480px, 50vw"
                src={brand.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-5">
                <h3 className="text-xl leading-tight md:text-3xl">{brand.name}</h3>
                <p className="mt-1 text-sm text-white/85 md:text-base">
                  {brand.count} {brand.count === 1 ? "design" : "designs"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dukaan */}
      <section className="bg-black text-white">
        <div className="container mx-auto grid gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <img
            src="/catalog/shop-display.webp"
            alt="Sneakers lined up inside Ozy Sneakers, Pundri"
            loading="lazy"
            decoding="async"
            width={800}
            height={986}
            className="h-[380px] w-full object-cover md:h-[600px]"
          />
          <div>
            <h2 className="text-4xl leading-[1.02] md:text-6xl">Try them on before you pay.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
              Wear both shoes, walk around, check the fit. Buy only if they feel right.
            </p>
            <dl className="mt-10 border-t border-white/25">
              <div className="grid gap-1 border-b border-white/25 py-5 sm:grid-cols-[110px_1fr]">
                <dt className="font-bold">Where</dt>
                <dd className="text-white/85">Gaushala Market (Jashan Complex), Habri Road, Pundri, Haryana 136026</dd>
              </div>
              <div className="grid gap-1 border-b border-white/25 py-5 sm:grid-cols-[110px_1fr]">
                <dt className="font-bold">Open</dt>
                <dd className="text-white/85">8:00 am to 8:30 pm, every day</dd>
              </div>
              <div className="grid gap-1 border-b border-white/25 py-5 sm:grid-cols-[110px_1fr]">
                <dt className="font-bold">Call</dt>
                <dd className="flex flex-wrap gap-x-6 gap-y-2 text-white/85">
                  <a href="tel:+917900051580" className="underline underline-offset-4 hover:text-white">79000-51580</a>
                  <a href="tel:+919053474158" className="underline underline-offset-4 hover:text-white">90534-74158</a>
                </dd>
              </div>
            </dl>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center bg-accent px-8 font-bold text-white transition-colors hover:bg-white hover:text-black sm:w-auto"
            >
              Get directions
            </a>
          </div>
        </div>
        <LazyMap />
      </section>

      {/* FAQ */}
      <section className="container mx-auto grid gap-10 px-4 py-20 md:px-6 md:py-32 lg:grid-cols-[4fr_7fr] lg:gap-20" aria-labelledby="faq-heading">
        <div>
          <h2 id="faq-heading" className="text-4xl md:text-6xl">Before you visit</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Aur sawaal hai? Shop team se direct WhatsApp par baat karein.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center border-b-2 border-current font-bold transition-colors hover:text-accent"
          >
            WhatsApp the shop
          </a>
        </div>
        <Accordion type="single" collapsible className="border-t border-black/20">
          {frequentlyAskedQuestions.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-b border-black/20">
              <AccordionTrigger className="min-h-[68px] py-5 text-left text-lg font-bold hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 pr-8 text-base leading-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Review */}
      <section id="reviews" className="bg-accent text-white">
        <div className="container mx-auto flex flex-col gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-20">
          <h2 className="max-w-[13em] text-4xl leading-[1.02] md:text-6xl">Been to the shop? Tell others how it was.</h2>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 shrink-0 items-center justify-center bg-white px-8 font-bold text-black transition-colors hover:bg-black hover:text-white"
          >
            Write a Google review
          </a>
        </div>
      </section>
    </div>
  );
}
