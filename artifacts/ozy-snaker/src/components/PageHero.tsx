import type { ReactNode } from "react";
import { catalogSrcSet } from "@/data/catalog";

interface PageHeroProps {
  title: ReactNode;
  text: string;
  image: string;
  children?: ReactNode;
}

/** Andar wale pages ka top: kaala background, daayi taraf dukaan ke joote ki photo. */
export function PageHero({ title, text, image, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="absolute inset-y-0 right-0 w-full md:w-[52%]">
        <img
          srcSet={catalogSrcSet(image)}
          sizes="(min-width: 768px) 52vw, 100vw"
          src={image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 md:bg-gradient-to-r md:from-black md:via-transparent" />
      </div>
      <div className="container relative mx-auto flex min-h-[380px] flex-col justify-end px-4 pb-10 pt-16 md:min-h-[420px] md:justify-center md:px-6 md:py-20">
        <h1 className="max-w-[11em] text-[2.75rem] leading-[1] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">{text}</p>
        {children}
      </div>
    </section>
  );
}
