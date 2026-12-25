import { Link } from "wouter";
import { MapPin } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";
import { INSTAGRAM_URL, MAPS_URL, WHATSAPP_NUMBER, YOUTUBE_URL } from "@/data/siteConfig";

const pageLinks = [
  { label: "Home", path: "/" },
  { label: "Collection", path: "/shoes" },
  { label: "Gallery", path: "/gallery" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
  { label: "Shoes Shop Kaithal", path: "/shoes-shop-kaithal" },
];

const brands = ["Jordan", "Nike", "Onitsuka Tiger", "Adidas", "New Balance", "Reebok"];

const socials = [
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: SiWhatsapp },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: SiInstagram },
  { label: "YouTube", href: YOUTUBE_URL, Icon: SiYoutube },
  { label: "Google Maps", href: MAPS_URL, Icon: MapPin },
];

const linkClass = "inline-block py-1.5 text-white/80 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#070d2b] text-white">
      <div className="container mx-auto px-4 pt-16 md:px-6 md:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.7fr_1.5fr_0.9fr_1fr] lg:gap-x-12">
          {/* Dukaan */}
          <div className="col-span-2 md:col-span-1">
            <img
              src="/ozy-logo.webp"
              alt="Ozy Sneakers logo"
              width={192}
              height={192}
              loading="lazy"
              decoding="async"
              className="h-20 w-20 rounded-2xl"
            />
            <p className="mt-6 font-display text-2xl font-extrabold leading-tight">
              Step into comfort,
              <br />
              walk in style.
            </p>
            <ul className="mt-7 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-[#070d2b]"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h2 className="text-lg">Visit the shop</h2>
            <p className="mt-4 max-w-xs leading-relaxed text-white/80">
              Gaushala Market (Jashan Complex), Habri Road, Pundri, District Kaithal, Haryana 136026
            </p>
            <p className="mt-3 text-white/80">8:00 am to 8:30 pm, every day</p>
            <p className="mt-4 flex flex-col items-start text-xl font-bold">
              <a href="tel:+917900051580" className="py-1.5 hover:underline">79000-51580</a>
              <a href="tel:+919053474158" className="py-1.5 hover:underline">90534-74158</a>
            </p>
          </div>

          <nav aria-label="Pages">
            <h2 className="text-lg">Pages</h2>
            <ul className="mt-3">
              {pageLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Brands">
            <h2 className="text-lg">Brands</h2>
            <ul className="mt-3">
              {brands.map((brand) => (
                <li key={brand}>
                  <Link href={`/shoes?search=${encodeURIComponent(brand)}`} className={linkClass}>{brand}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 border-t border-white/20 py-6 text-sm text-white/70 md:mt-20">
          <p>&copy; {new Date().getFullYear()} Ozy Sneakers, Pundri. Sneakers for Kaithal, Cheeka, Kalayat and nearby.</p>
        </div>
      </div>

      {/* Bada naam: screen ki poori chaudai */}
      <p
        aria-hidden="true"
        className="select-none whitespace-nowrap pb-14 text-center font-display text-[13.2vw] font-extrabold leading-none tracking-tighter text-[#2447e8] md:pb-8"
      >
        Ozy Sneakers
      </p>
    </footer>
  );
}
