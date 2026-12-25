import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { PageHero } from "@/components/PageHero";
import { INSTAGRAM_URL, MAPS_URL, SITE_URL, canonicalUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";

const points = [
  {
    title: "Try first",
    text: "Come to the shop, try the pair on, check the fit and the finish, and buy only when you are happy with it.",
  },
  {
    title: "Ask freely",
    text: "Send us a design on WhatsApp and we will tell you the price and the sizes we have.",
  },
  {
    title: "See it all here",
    text: "Sports shoes, running shoes and casual sneakers. New pairs go up on this site and on our Instagram.",
  },
];

export default function About() {
  return (
    <div className="flex w-full flex-col">
      {/* SEO */}
      <Helmet>
        <title>{seoPages.pages.about.title}</title>
        <meta name="title" content={seoPages.pages.about.title} />
        <meta name="description" content={seoPages.pages.about.description} />
        <meta name="keywords" content="shoes shop Kaithal, bharosemand shoe dukan Kaithal, genuine shoes Kaithal, Pundri shoe shop, achhi dukan shoes ki, sneaker store Kaithal district" />
        <link rel="canonical" href={canonicalUrl("/about")} />
        <meta property="og:title" content={seoPages.pages.about.title} />
        <meta property="og:description" content={seoPages.pages.about.description} />
        <meta property="og:url" content={`${SITE_URL}/about`} />
        <meta property="og:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <meta name="twitter:title" content={seoPages.pages.about.title} />
        <meta name="twitter:description" content={seoPages.pages.about.description} />
        <meta name="twitter:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
      </Helmet>
      <PageHero
        title="Our story"
        text="A sneaker shop in Pundri, for people who like to try before they buy."
        image="/catalog/nike-running-white-navy.webp"
      />

      <section className="container mx-auto px-4 py-20 md:px-6 md:py-32">
        <p className="max-w-[24em] text-2xl font-bold leading-snug md:text-4xl md:leading-tight">
          Ozy Sneakers is on Habri Road, Pundri. Customers come from Kaithal city, Cheeka, Kalayat and the villages
          around, and every pair in the shop can be worn before it is bought.
        </p>
        <div className="mt-14 grid gap-10 border-t border-black/20 pt-10 md:mt-20 md:grid-cols-3 md:gap-12">
          {points.map((point) => (
            <div key={point.title}>
              <h2 className="text-2xl md:text-3xl">{point.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{point.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid bg-black text-white md:grid-cols-2">
        <img
          src="/catalog/shop-display.webp"
          alt="Sneakers lined up inside Ozy Sneakers, Pundri"
          loading="lazy"
          decoding="async"
          width={800}
          height={986}
          className="h-[360px] w-full object-cover md:h-[560px]"
        />
        <div className="flex flex-col justify-center px-4 py-14 md:px-12 lg:px-20">
          <h2 className="text-4xl leading-[1.02] md:text-6xl">Come and see the shelf.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
            Gaushala Market (Jashan Complex), Habri Road, Pundri. Open 8:00 am to 8:30 pm, every day.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center bg-accent px-8 font-bold transition-colors hover:bg-white hover:text-black">
              Get directions
            </a>
            <Link href="/shoes" className="inline-flex min-h-14 items-center justify-center border border-white/60 px-8 font-bold transition-colors hover:bg-white hover:text-black">
              See the collection
            </Link>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
            Follow us on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
