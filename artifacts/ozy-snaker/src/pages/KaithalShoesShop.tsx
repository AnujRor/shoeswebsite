import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SITE_URL, canonicalUrl } from "@/data/siteConfig";
import seoPages from "@/data/seoPages.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import shopImg from "@assets/optimized/best-shoes-shop.webp";

const page = seoPages.pages.kaithal;
const MAPS_URL = "https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99";
const WHATSAPP_URL = "https://wa.me/917900051580";

// Kaithal district ke areas jahan se customers aate hain / delivery poochh sakte hain
const areasServed = [
  "Kaithal City",
  "Pundri",
  "Habri",
  "Dhand",
  "Fatehpur",
  "Rajound",
  "Kaul",
  "Siwan",
  "Cheeka",
  "Guhla",
  "Kalayat",
  "Kheri Raiwali",
];

const categories = [
  { title: "Sports Shoes", text: "Gym, cricket, football aur daily workout ke liye grip aur cushioning wale sports shoes." },
  { title: "Running Shoes", text: "Morning walk, jogging aur running ke liye lightweight aur comfortable running shoes." },
  { title: "Casual Sneakers", text: "College, office aur outing ke liye trending white, black aur colourful casual sneakers." },
  { title: "Branded Sneakers", text: "Nike, Jordan, New Balance, Onitsuka Tiger aur Louis Vuitton styles ke sneakers." },
];

const kaithalFaqs = [
  {
    question: "Kaithal mein best shoes shop kaun si hai?",
    answer:
      "Ozy Sneakers Kaithal district ki ek popular sneaker shop hai jo Pundri mein hai. Yahan sports shoes, running shoes, casual sneakers aur branded sneakers ka collection hai, aur aap shop par aakar pair pehen kar try kar sakte ho.",
  },
  {
    question: "Kaithal mein branded sneakers kahan milte hain?",
    answer:
      "Ozy Sneakers par Nike, Jordan, New Balance, Onitsuka Tiger aur Louis Vuitton styles ke sneakers milte hain. Latest stock website ki Collection page par dekhein ya WhatsApp +91 79000-51580 par poochhein.",
  },
  {
    question: "Kaithal se Ozy Sneakers kaise pahunchein?",
    answer:
      "Ozy Sneakers Gaushala Market (Jashan Complex), Habri Road, Pundri, Haryana 136026 par hai. Kaithal city se Pundri road se aa sakte ho. Exact route ke liye website par 'Get Directions' (Google Maps) button use karein.",
  },
  {
    question: "Kya Kaithal mein sneakers ki home delivery milti hai?",
    answer:
      "Pundri aur aas-paas ke areas mein home delivery ki ja sakti hai. Kaithal ke aapke area mein delivery aur charges confirm karne ke liye +91 79000-51580 par WhatsApp ya call karein.",
  },
  {
    question: "Kaithal mein men's sports shoes aur running shoes kahan milenge?",
    answer:
      "Ozy Sneakers mein ladkon aur men ke liye sports shoes, running shoes aur gym shoes milte hain. Ladies aur kids ke sneakers available nahi hain.",
  },
  {
    question: "Ozy Sneakers ki timing kya hai?",
    answer:
      "Shop subah 8:00 baje se raat 8:30 baje tak khuli rehti hai. Kaithal se aane se pehle +91 79000-51580 ya +91 90534-74158 par call karke stock aur timing confirm kar lein.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export default function KaithalShoesShop() {
  const url = canonicalUrl(page.path);

  return (
    <div className="flex flex-col w-full">
      <Helmet>
        <title>{page.title}</title>
        <meta name="title" content={page.title} />
        <meta name="description" content={page.description} />
        <meta
          name="keywords"
          content="shoes shop in Kaithal, best shoes shop in Kaithal, sneaker shop Kaithal, sports shoes shop Kaithal, branded shoes Kaithal, Nike shoes Kaithal, Jordan shoes Kaithal, running shoes Kaithal, juta dukan Kaithal, joote ki dukan Kaithal, shoes shop near Kaithal, Kaithal shoe store, Pundri shoes shop"
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={`${SITE_URL}${page.path}`} />
        <meta property="og:image" content={`${SITE_URL}/og-image.webp`} />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.webp`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Shoes Shop in Kaithal", item: url },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: kaithalFaqs.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[70vh] w-full flex items-end bg-black overflow-hidden">
        <img
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-50"
          src={shopImg}
          alt="Ozy Sneakers shoes shop - Pundri, Kaithal, Haryana"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-black/20" />
        <div className="container mx-auto px-4 md:px-6 relative z-20 pt-32 pb-12 md:pb-16">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-4xl">
            <span className="text-accent font-mono font-bold tracking-widest uppercase mb-6 block border-l-4 border-accent pl-4">
              Kaithal District · Haryana
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase italic text-white leading-[0.9] mb-6 tracking-tighter">
              Shoes Shop in <span className="text-accent">Kaithal</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-xl max-w-2xl font-medium leading-relaxed">
              Ozy Sneakers — Kaithal district ki sneaker shop, Pundri mein. Sports shoes, running shoes,
              casual sneakers aur branded sneakers ek hi jagah, pehen kar try karke lo.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 bg-accent px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors duration-300"
              >
                WhatsApp Karein
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-white px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors duration-300"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase italic tracking-tight mb-6">
              Kaithal mein Sneakers ki <span className="text-accent">Bharosemand</span> Dukan
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              <p>
                Agar aap Kaithal mein achhi shoes shop dhoondh rahe ho, toh Ozy Sneakers aapke liye hai. Hamari shop
                Gaushala Market (Jashan Complex), Habri Road, Pundri mein hai — Kaithal district ke andar — aur
                Kaithal city, Cheeka, Kalayat, Rajound, Siwan aur aas-paas ke gaon se customers yahan aate hain.
              </p>
              <p>
                Yahan aap har pair pehen kar, size check karke aur aaram se compare karke kharid sakte ho. Online
                order ke size aur quality ke risk ke bina, sahi fit aur sahi daam mein apna pair lo.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24 bg-neutral-50 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase italic tracking-tight mb-10 text-center">
            Kaithal ke liye <span className="text-accent">Collection</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item) => (
              <div key={item.title} className="border border-black/10 bg-white p-6">
                <h3 className="font-display text-xl font-black uppercase italic mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/shoes"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-display font-black uppercase tracking-widest hover:bg-accent transition-colors duration-300"
            >
              Collection Dekhein <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Areas served */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase italic tracking-tight mb-4">
            Kaithal District ke <span className="text-accent">Areas</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            In sab jagah se customers Ozy Sneakers aate hain. Home delivery ke liye apna area WhatsApp par batayein.
          </p>
          <ul className="flex flex-wrap gap-3">
            {areasServed.map((area) => (
              <li
                key={area}
                className="border border-black/15 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest"
              >
                {area}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border border-black/10 p-6">
              <h3 className="font-display text-lg font-black uppercase italic mb-2">Address</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ozy Sneakers, Gaushala Market (Jashan Complex), Habri Road, Pundri, District Kaithal, Haryana 136026
              </p>
            </div>
            <div className="border border-black/10 p-6">
              <h3 className="font-display text-lg font-black uppercase italic mb-2">Timing & Contact</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Roz subah 8:00 – raat 8:30 ·{" "}
                <a href="tel:+917900051580" className="underline hover:text-accent">+91 79000-51580</a> ·{" "}
                <a href="tel:+919053474158" className="underline hover:text-accent">+91 90534-74158</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-neutral-50" aria-labelledby="kaithal-faq-heading">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2
            id="kaithal-faq-heading"
            className="font-display text-3xl sm:text-5xl font-black uppercase italic tracking-tight mb-10 text-center"
          >
            Kaithal <span className="text-accent">FAQs</span>
          </h2>
          <Accordion type="single" collapsible className="border-t border-black/15">
            {kaithalFaqs.map((item, index) => (
              <AccordionItem key={item.question} value={`kfaq-${index}`} className="border-b border-black/15">
                <AccordionTrigger className="min-h-[68px] py-5 text-left font-display text-base font-bold uppercase tracking-wide hover:no-underline sm:text-lg [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-accent">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-10 text-sm leading-7 text-muted-foreground sm:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="font-bold uppercase tracking-widest text-sm underline hover:text-accent">
              Contact Page
            </Link>
            <Link href="/gallery" className="font-bold uppercase tracking-widest text-sm underline hover:text-accent">
              Gallery
            </Link>
            <Link href="/about" className="font-bold uppercase tracking-widest text-sm underline hover:text-accent">
              About Ozy Sneakers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
