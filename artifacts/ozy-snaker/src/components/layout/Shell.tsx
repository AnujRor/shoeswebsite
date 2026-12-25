import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { lazy, ReactNode, Suspense, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { WHATSAPP_NUMBER } from "@/data/siteConfig";

// Chatbot page dikhne ke baad load hota hai, taaki pehli screen jaldi khule.
const ChatBot = lazy(() => import("../ChatBot").then((m) => ({ default: m.ChatBot })));

function useAfterPageLoad(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setReady(true), 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);
  return ready;
}

export function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const chatReady = useAfterPageLoad();
  const isAdmin = location === "/admin";

  return (
    <div className="flex flex-col min-h-[100dvh] overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-[68px]">
        {children}
      </main>
      <Footer />

      {/* Phone par hamesha saamne: Call aur WhatsApp */}
      {!isAdmin && (
        <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 pb-safe bg-[#0b7a43] md:hidden">
          <a href="tel:+917900051580" className="flex h-14 items-center justify-center gap-2 bg-black font-bold text-white">
            <Phone className="h-5 w-5" aria-hidden="true" /> Call
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center justify-center gap-2 font-bold text-white"
          >
            <SiWhatsapp className="h-5 w-5" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      )}

      {!isAdmin && chatReady && (
        <Suspense fallback={null}>
          <ChatBot />
        </Suspense>
      )}
    </div>
  );
}
