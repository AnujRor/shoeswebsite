import { SiWhatsapp } from "react-icons/si";
import { cn } from "@/lib/utils";
import { whatsappEnquiryUrl } from "@/data/siteConfig";

interface WhatsAppButtonProps {
  product: { id: string; name: string };
  className?: string;
  size?: "sm" | "lg";
}

/** "Ask Price on WhatsApp" — chat mein joote ka naam pehle se likha aata hai. */
export function WhatsAppButton({ product, className, size = "sm" }: WhatsAppButtonProps) {
  return (
    <div className={className}>
      <a
        href={whatsappEnquiryUrl(product)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ask the price of ${product.name} on WhatsApp`}
        className={cn(
          "flex w-full items-center justify-center gap-2 bg-[#128C4A] text-center font-bold text-white transition-colors duration-300 hover:bg-[#0e6e3a]",
          size === "lg" ? "min-h-16 px-6 py-4 text-base sm:text-lg" : "min-h-11 gap-1.5 px-1 py-2.5 text-[11px] min-[360px]:whitespace-nowrap min-[400px]:text-xs sm:text-sm",
        )}
      >
        <SiWhatsapp className={size === "lg" ? "h-6 w-6 shrink-0" : "h-4 w-4 shrink-0"} aria-hidden="true" />
        Ask Price on WhatsApp
      </a>
    </div>
  );
}
