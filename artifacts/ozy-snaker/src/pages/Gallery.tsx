import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { SITE_URL, canonicalUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";
import { catalogSnapshot, catalogSrcSet } from "@/data/catalog";

// ─── ADD YOUR IMAGES HERE ───────────────────────────────────────────────────
// Sirf image ka path likho. New image add karni ho to:
//  1. File ko attached_assets/ folder mein daalo
//  2. Neeche import karo (jaise existing imports)
//  3. galleryItems array mein { type: "image", src: variable } add karo

// Images
import img11 from "@assets/1000058282_1784972900632.webp";
import img12 from "@assets/optimized/1000058284_1784972900635.webp";
import img13 from "@assets/1000058290_1784972900636.webp";
import img14 from "@assets/optimized/1000057604_1784972900638.webp";
import img15 from "@assets/1000057602_1784972900639.webp";
import img16 from "@assets/optimized/1000057606_1784972900640.webp";
import img17 from "@assets/gallery/1000058286_1784972900643.webp";
import img18 from "@assets/1000058280_1784972900645.webp";
import img19 from "@assets/gallery/1000058272_1784972900647.webp";
import img20 from "@assets/gallery/1000058274_1784972900649.webp";
import img21 from "@assets/gallery/1000058270_1784972900651.webp";
import img22 from "@assets/gallery/1000058262_1784972900652.webp";
import img23 from "@assets/gallery/1000058268_1784972900653.webp";
import img24 from "@assets/optimized/1000058264_1784972900655.webp";
import img25 from "@assets/gallery/1000058276_1784972900656.webp";
import img26 from "@assets/gallery/1000058260_1784972900658.webp";
import img27 from "@assets/optimized/1000058288_1784973470349.webp";
import img28 from "@assets/1000058302_1784973470350.webp";
import img29 from "@assets/optimized/1000058294_1784973470352.webp";
import img30 from "@assets/1000058296_1784973470353.webp";
import img31 from "@assets/1000058300_1784973470355.webp";
import img32 from "@assets/optimized/1000058292_1784973470356.webp";
import img33 from "@assets/optimized/1000058306_1784973470358.webp";
import img34 from "@assets/1000058298_1784973470359.webp";
import img35 from "@assets/1000058304_1784973470361.webp";

// ─── ADD YOUR VIDEOS HERE ────────────────────────────────────────────────────
// Video add karni ho to:
//  1. Video file ko attached_assets/ folder mein daalo
//  2. Neeche import karo
//  3. galleryItems array mein { type: "video", src: variable } add karo

const galleryItems: { type: "image" | "video"; src: string; width?: number; height?: number }[] = [
  // Client ke Instagram (@ozy_sneakers1223) se — public/catalog/
  { type: "image", src: "/catalog/shop-display.webp", width: 800, height: 986 },
  ...catalogSnapshot.filter((item) => item.isNew).map((item) => ({ type: "image" as const, src: item.image, width: 900, height: 900 })),
  { type: "image", src: img11, width: 500, height: 459 },
  { type: "image", src: img12, width: 720, height: 899 },
  { type: "image", src: img13, width: 1206, height: 1166 },
  { type: "image", src: img14, width: 900, height: 730 },
  { type: "image", src: img15, width: 837, height: 819 },
  { type: "image", src: img16, width: 900, height: 675 },
  { type: "image", src: img17, width: 712, height: 472 },
  { type: "image", src: img18, width: 1080, height: 720 },
  { type: "image", src: img19, width: 706, height: 625 },
  { type: "image", src: img20, width: 706, height: 707 },
  { type: "image", src: img21, width: 706, height: 683 },
  { type: "image", src: img22, width: 706, height: 484 },
  { type: "image", src: img23, width: 706, height: 698 },
  { type: "image", src: img24, width: 706, height: 1201 },
  { type: "image", src: img25, width: 706, height: 707 },
  { type: "image", src: img26, width: 706, height: 697 },
  { type: "image", src: img27, width: 780, height: 780 },
  { type: "image", src: img28, width: 1024, height: 576 },
  { type: "image", src: img29, width: 900, height: 1199 },
  { type: "image", src: img30, width: 1024, height: 683 },
  { type: "image", src: img31, width: 500, height: 474 },
  { type: "image", src: img32, width: 900, height: 1200 },
  { type: "image", src: img33, width: 900, height: 1200 },
  { type: "image", src: img34, width: 750, height: 500 },
  { type: "image", src: img35, width: 500, height: 495 },
  // { type: "video", src: myVideo },   ← Video example
];
// ─────────────────────────────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: "easeOut" as const },
  }),
};

export default function Gallery() {
  return (
    <div className="flex flex-col w-full">
      {/* SEO */}
      <Helmet>
        <title>{seoPages.pages.gallery.title}</title>
        <meta name="title" content={seoPages.pages.gallery.title} />
        <meta name="description" content={seoPages.pages.gallery.description} />
        <meta name="keywords" content="best shoes in Pundri (Kaithal), best shoes shop Pundri, best sneaker shop Kaithal, sneakers shop Pundri, Pundri shoe store, naye shoes design, latest shoes 2026, new sneakers, shoe design dekhna" />
        <link rel="canonical" href={canonicalUrl("/gallery")} />
        <meta property="og:title" content={seoPages.pages.gallery.title} />
        <meta property="og:description" content={seoPages.pages.gallery.description} />
        <meta property="og:url" content={`${SITE_URL}/gallery`} />
        <meta property="og:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <meta name="twitter:title" content={seoPages.pages.gallery.title} />
        <meta name="twitter:description" content={seoPages.pages.gallery.description} />
        <meta name="twitter:image" content="https://ozy-sneakers-frontend.vercel.app/og-image.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            "name": "Ozy Sneakers Gallery – Latest Shoe Designs Pundri Kaithal",
            "url": canonicalUrl("/gallery"),
            "publisher": { "@type": "Organization", "name": "Ozy Sneakers" },
            "inLanguage": "en-IN",
            "hasPart": galleryItems.filter(i => i.type === "image").slice(0, 25).map((item, i) => ({
              "@type": "ImageObject",
              "name": `Shoe design ${i + 1} – Ozy Sneakers Pundri Kaithal`,
              "contentUrl": `${SITE_URL}${item.src}`
            }))
          })}
        </script>
      </Helmet>
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[320px] flex items-center justify-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-black" />
        {/* Radial glow — orange center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,90,0,0.22) 0%, rgba(255,90,0,0.06) 45%, transparent 70%)",
          }}
        />
        {/* Top-left accent stripe */}
        <div
          className="absolute top-0 left-0 w-full h-1"
          style={{ background: "linear-gradient(to right, #ff5a00, transparent)" }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Big faded text behind */}
        <span
          className="absolute select-none font-display font-black uppercase italic tracking-tighter text-white pointer-events-none"
          style={{
            fontSize: "clamp(80px, 18vw, 220px)",
            opacity: 0.04,
            whiteSpace: "nowrap",
          }}
        >
          GALLERY
        </span>
        {/* Bottom fade to page bg */}
        <div
          className="absolute bottom-0 left-0 w-full h-20"
          style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--background)))" }}
        />

        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <span className="text-accent font-mono font-bold tracking-widest uppercase text-sm mb-5 block">
            Our Collection
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase italic tracking-tighter mb-5 leading-none text-white">
            Ozy <span className="text-accent">Gallery</span>
          </h1>
          <p className="text-lg text-white/60 font-medium leading-relaxed max-w-xl mx-auto">
            Exclusive drops, style shots, and behind-the-scenes moments.
          </p>
        </motion.div>
      </section>

      {/* Grid Section */}
      <div className="container mx-auto px-4 md:px-6 py-16">

      {/* Grid */}
      {galleryItems.length === 0 ? (
        <div className="text-center py-32 text-muted-foreground">
          <p className="text-2xl font-display font-black uppercase italic">Gallery coming soon</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              initial={i === 0 ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="break-inside-avoid overflow-hidden group relative bg-secondary/20"
            >
              {item.type === "image" ? (
                <img
                  srcSet={catalogSrcSet(item.src)}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  src={item.src}
                  alt={`Shoe design ${i + 1} - Ozy Sneakers Pundri Kaithal`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  width={item.width}
                  height={item.height}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-auto object-cover"
                  controls
                  playsInline
                  preload="metadata"
                />
              )}
              {/* Hover overlay */}
              {item.type === "image" && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-16 md:mt-24 flex flex-col items-center justify-center gap-6 border-t border-border pt-12 md:pt-16 text-center"
      >
        <p className="font-mono font-bold uppercase tracking-widest text-accent">
          Koi design pasand aaya?
        </p>
        <h2 className="font-display font-black text-3xl sm:text-5xl uppercase italic tracking-tight">
          Order <span className="text-accent">on WhatsApp</span>
        </h2>
        <p className="max-w-xl text-lg text-muted-foreground font-medium">
          New stock aata rehta hai — Pundri, Kaithal ki dukan pe try karein ya seedha WhatsApp pe order karein.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://wa.me/917900051580"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-accent text-white font-display font-black uppercase tracking-widest px-8 py-4 text-lg hover:bg-primary transition-colors duration-300"
          >
            Order on WhatsApp
          </a>
          <Link
            href="/shoes"
            className="inline-flex items-center justify-center border border-primary text-primary font-display font-black uppercase tracking-widest px-8 py-4 text-lg hover:bg-accent hover:border-accent hover:text-white transition-colors duration-300"
          >
            View Collection
          </Link>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
