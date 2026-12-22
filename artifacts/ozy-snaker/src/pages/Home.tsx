import { useCatalog } from "@/hooks/use-catalog";
import { Link } from "wouter";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Helmet } from "react-helmet-async";
import { INSTAGRAM_URL, SITE_URL, canonicalUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Home showcase video — sirf mobile pe dikhta hai (desktop pe 3 image slideshow)
import shopVideo from "@assets/best-shoes-shop.mp4";

// The Classics slideshow images
import classics1 from "@assets/1000058847_1785229670276.webp";
import classics2 from "@assets/1000058862_1785229670278.webp";
import classics3 from "@assets/1000058859_1785229670280.webp";
import classics4 from "@assets/1000058853_1785229670281.webp";
import classics5 from "@assets/1000058856_1785229670283.webp";

const classicsImages = [classics1, classics2, classics3, classics4, classics5];

// Time-based showcase slideshow images
import timeBg1 from "@assets/optimized/Gemini_Generated_Image_5kyzzp5kyzzp5kyz_1786044429873.webp";
import timeBg2 from "@assets/Gemini_Generated_Image_itzb7litzb7litzb_1786044445286.webp";
import timeBg3 from "@assets/optimized/Gemini_Generated_Image_imaaudimaaudimaa_1786044455707.webp";

const hotDropImages = [timeBg1, timeBg2, timeBg3];

/**
 * Showcase background: mobile pe video, desktop pe 3-image slideshow.
 * Alag component hai taaki har 2.5s slide badalne par poora Home page
 * re-render na ho, aur video/images tabhi load hon jab section paas aaye.
 */
function ShowcaseBackground({ isMobile }: { isMobile: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "0px" });
  const visible = useInView(ref, { margin: "100px 0px" });
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (isMobile || !visible) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % hotDropImages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isMobile, visible]);

  return (
    <div ref={ref} className="absolute inset-0 z-0 bg-black">
      {near && isMobile && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={shopVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {near && !isMobile && (
        <AnimatePresence mode="sync">
          <motion.div
            key={slideIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              backgroundImage: `url(${hotDropImages[slideIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </AnimatePresence>
      )}
    </div>
  );
}

/** Infinite CSS animations ko tab pause karo jab section screen par na ho (GPU ka kaam bachta hai). */
function useAnimationsWhenVisible<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { margin: "100px 0px" });
  return { ref, pausedClass: visible ? "" : " anim-paused" };
}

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

const googleReviewUrl = "https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99";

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

// Image imports
// Hero images public/ folder se (stable URL) — index.html inhe turant preload karta hai
const HERO_DESKTOP = "/hero-desktop.webp";
const HERO_MOBILE = "/hero-mobile.webp";
import statsBg from "@assets/optimized/image_1784883327092.webp";

function AnimatedStatValue({
  value,
  suffix,
  delay,
}: {
  value: number;
  suffix: string;
  delay: number;
}) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.6 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const animateValue = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animateValue);
      }
    };

    frameId = requestAnimationFrame(animateValue);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <motion.span
      ref={valueRef}
      initial={{ opacity: 0, y: 18, scale: 0.86 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.65, delay: delay + 0.1, ease: "easeOut" }}
      className="text-4xl md:text-6xl font-display font-black text-white leading-none mb-3"
    >
      {displayValue}
      {suffix}
    </motion.span>
  );
}

export default function Home() {
  const { items } = useCatalog();
  const isMobile = useIsMobile();
  const marqueeAnim = useAnimationsWhenVisible<HTMLDivElement>();
  const classicsAnim = useAnimationsWhenVisible();
  const reviewsAnim = useAnimationsWhenVisible();

  const marked = items.filter((item) => item.isNew);
  const newArrivals = (marked.length > 0 ? marked : items).slice(0, 8);
  const brandCount = new Set(items.map((item) => item.brand)).size;

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  return (
    <div className="flex flex-col w-full">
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

      {/* Hero Section */}
      <section className="relative h-[95vh] min-h-[500px] sm:min-h-[600px] w-full flex items-end bg-black overflow-hidden">
        {/* Hero background — mobile pe shop photo, baaki devices pe existing hero image */}
        <picture>
          <source media="(max-width: 767px)" srcSet={HERO_MOBILE} />
          <img
            className="absolute inset-0 z-0 h-full w-full object-cover object-center md:object-top"
            src={HERO_DESKTOP}
            alt="Ozy Sneakers shop hero image, Pundri Kaithal"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to top, black 35%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.15) 100%)' }} />
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 pb-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl pr-0 sm:pr-6 md:pr-0"
          >
            <span className="text-accent font-mono font-bold tracking-widest uppercase mb-6 block border-l-4 border-accent pl-4">
              The Next Evolution
            </span>
            <h1 className="font-display text-[2rem] sm:text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] font-black uppercase italic text-white leading-[0.85] mb-8 tracking-tighter">
              OZY<br/>SNEAKERS
            </h1>
            <p className="text-gray-300 text-base sm:text-xl md:text-2xl lg:text-3xl max-w-2xl font-medium leading-relaxed">
              Step Into Style – Ozy Sneakers
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-white text-black py-6 border-y-8 border-black overflow-hidden relative z-30">
        <div ref={marqueeAnim.ref} className={`marquee-container${marqueeAnim.pausedClass}`}>
          <div className="marquee-content font-display font-black text-xl md:text-3xl uppercase tracking-widest italic flex gap-8 md:gap-12">
            <span>Ozy Sneakers</span>
            <span>//</span>
            <span>Unmatched Speed</span>
            <span>//</span>
            <span>Street Ready</span>
            <span>//</span>
            <span>Electric Energy</span>
            <span>//</span>
            <span>Ozy Sneakers</span>
            <span>//</span>
            <span>Unmatched Speed</span>
            <span>//</span>
            <span>Street Ready</span>
            <span>//</span>
            <span>Electric Energy</span>
          </div>
        </div>
      </div>

      {/* New Arrivals */}
      <section className="py-24 md:py-40 relative overflow-hidden">
        {/* Looping background — mobile pe video, desktop pe 3 images (lazy) */}
        <ShowcaseBackground isMobile={isMobile} />
        <div className="absolute inset-0 z-0 bg-black/60" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
        >
          <div>
            <span className="font-mono font-bold tracking-widest uppercase mb-4 block text-accent">
              Naya Stock
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase italic mb-4 tracking-tight text-white">
              New Arrivals
            </h2>
            <p className="text-lg sm:text-2xl font-medium text-white/80">
              Fresh pairs, just in store. Ask the price on WhatsApp.
            </p>
          </div>
          <Link href="/shoes" className="hidden md:flex items-center gap-3 font-display font-bold text-xl uppercase tracking-widest transition-colors text-white hover:text-accent">
            View Collection <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {newArrivals.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
            >
              <ProductCard product={product} onDark />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/shoes" className="inline-flex items-center gap-3 font-display font-bold text-xl uppercase tracking-widest border-b-2 border-white text-white pb-2 hover:text-accent hover:border-accent transition-colors">
            View Collection <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section
        className="py-16 border-y border-border relative overflow-hidden"
        style={{
          background: '#0a0a0a',
        }}
      >
        {/* Radial red glow from center */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 80% 120% at 50% 50%, rgba(220,38,38,0.28) 0%, rgba(180,20,20,0.10) 40%, transparent 70%)',
        }} />
        {/* Subtle diagonal lines texture */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '18px 18px',
        }} />
        {/* Bottom edge glow accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{
          background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.7) 30%, rgba(255,100,50,0.9) 50%, rgba(220,38,38,0.7) 70%, transparent)',
        }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{
          background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.7) 30%, rgba(255,100,50,0.9) 50%, rgba(220,38,38,0.7) 70%, transparent)',
        }} />
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              { value: items.length, suffix: '', label: 'Designs Online', delay: 0 },
              { value: brandCount, suffix: '', label: 'Brands', delay: 0.1 },
              { value: 7, suffix: '', label: 'Din Khula', delay: 0.2 },
            ].map(({ value, suffix, label, delay }) => (
              <motion.div
                key={label}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                transition={{ delay }}
                className="flex flex-col items-center justify-center text-center border border-white/20 bg-white/5 backdrop-blur-sm py-6 sm:py-8 px-3 sm:px-4"
              >
                <AnimatedStatValue value={value} suffix={suffix} delay={delay} />
                <span className="font-bold uppercase tracking-widest text-xs text-white/70">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Legacy / Best Sellers */}
      <section ref={classicsAnim.ref} className={`relative py-24 md:py-40 overflow-hidden${classicsAnim.pausedClass}`}>
        {/* Looping infinite scroll strip as background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="flex gap-0 h-full"
            style={{
              animation: "classicsScroll 18s linear infinite",
              width: "max-content",
            }}
          >
            {[...classicsImages, ...classicsImages, ...classicsImages].map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0 h-full"
                style={{ width: "clamp(180px, 50vw, 384px)" }}
              >
                <img
                  src={img}
                  alt={`Classic shoes ${(i % classicsImages.length) + 1} - Ozy Sneakers Pundri Kaithal`}
                  className="w-full h-full object-cover"
                  width={384}
                  height={480}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0 bg-black/65" />
        </div>

        {/* Text content on top */}
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center"
          >
            <span className="text-accent font-mono font-bold tracking-widest uppercase mb-4 block">
              Iconic Status
            </span>
              <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase italic mb-6 tracking-tighter text-white">The Classics</h2>
            <p className="text-lg sm:text-2xl text-white/80 font-medium max-w-2xl mx-auto">
              All-time favorites that define the culture and never miss.
            </p>
          </motion.div>
        </div>

        <style>{`
          @keyframes classicsScroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(calc(-100% / 3)); }
          }
        `}</style>
      </section>

      {/* Google Maps Embed */}
      <section className="container mx-auto px-4 md:px-6 py-24 md:py-32">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
        >
          <h2 className="font-display font-black text-2xl sm:text-4xl uppercase tracking-tight mb-8 italic">
            Find <span className="text-accent">Us</span>
          </h2>
          <LazyMap />
          <a
            href="https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-6 bg-primary text-primary-foreground px-6 py-3 sm:px-8 sm:py-4 font-display font-black uppercase tracking-widest text-base sm:text-lg hover:bg-accent transition-colors duration-300"
          >
            Get Directions
          </a>
        </motion.div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-border bg-neutral-50 py-20 md:py-28" aria-labelledby="faq-heading">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="mx-auto max-w-4xl"
          >
            <div className="mb-10 text-center md:mb-14">
              <span className="mb-4 block font-mono text-xs font-bold uppercase tracking-widest text-accent">
                Before You Visit
              </span>
              <h2
                id="faq-heading"
                className="font-display text-3xl font-black uppercase italic tracking-tight text-foreground sm:text-5xl"
              >
                Frequently <span className="text-accent">Asked</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Ozy Sneakers ki location, collection, size aur store visit se jude common sawaalon ke answers.
              </p>
            </div>

            <Accordion type="single" collapsible className="border-t border-black/15">
              {frequentlyAskedQuestions.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index}`}
                  className="border-b border-black/15"
                >
                  <AccordionTrigger className="min-h-[68px] py-5 text-left font-display text-base font-bold uppercase tracking-wide text-foreground hover:no-underline sm:text-lg [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-accent">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-10 text-sm leading-7 text-muted-foreground sm:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border border-black/10 bg-white p-5 sm:flex-row sm:px-6">
              <p className="text-center font-medium text-foreground sm:text-left">
                Aur sawaal hai? Shop team se direct baat karein.
              </p>
              <a
                href="https://wa.me/917900051580"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center bg-accent px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-black"
              >
                WhatsApp Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section ref={reviewsAnim.ref} id="reviews" className={`relative overflow-hidden border-t border-border bg-[#0a0a0a] py-20 md:py-28${reviewsAnim.pausedClass}`}>
        {/* Background image with heavy dark overlay */}
        <img
          src={statsBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.84) 45%, rgba(10,10,10,0.96) 100%)',
          }}
        />
        {/* Subtle ambient glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,255,255,0.05), transparent 70%)',
          }}
        />

        {/* Floating particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="review-particle absolute h-1 w-1 rounded-full bg-white/20"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDuration: `${3 + i * 0.5}s`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="mb-12 text-center"
          >
            <span className="mb-4 block font-mono font-bold uppercase tracking-widest text-accent">
              Customer Reviews
            </span>
            <h2 className="font-display text-3xl font-black uppercase italic tracking-tight text-white sm:text-5xl">
              Aapka <span className="text-accent">Experience</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Google review invite card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative z-10 mx-auto mt-14 max-w-md border border-white/15 bg-white/5 p-8 text-center backdrop-blur-sm sm:p-10"
            >
              <div className="relative mx-auto flex h-[52px] w-[52px] items-center justify-center bg-white">
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className="ripple-ring absolute inset-0 border border-accent/70"
                    style={{ animationDelay: `${i * 1.5}s` }}
                  />
                ))}
                <svg viewBox="0 0 24 24" className="h-6 w-6">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z" />
                  <path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a11.99 11.99 0 0 0 0 10.76l3.98-3.09z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
                </svg>
              </div>
              <p className="mt-5 font-display text-xl font-black uppercase italic text-white sm:text-2xl">
                Visit Pasand <span className="text-accent">Aayi?</span> 👟
              </p>
              <p className="mt-2.5 font-mono text-xs leading-relaxed tracking-wide text-white/50">
                Bas 2 minute do — aapka review doosre sneakerheads ki madad karega
              </p>
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2.5 bg-white px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
              >
                Write a Google Review
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
