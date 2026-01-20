import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

function CollectionBadge() {
  return (
    <div className="backdrop-blur bg-white flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-white/20 pointer-events-none"
      />
      <div className="bg-emerald-400 rounded-sm shrink-0 size-2" />
      <div className="font-syne font-semibold text-[10px] md:text-xs tracking-[0.12em] uppercase text-neutral-900">
        Autumn Collection 2024
      </div>
    </div>
  );
}

function ShopLink() {
  return (
    <div className="bg-secondary flex gap-4 md:gap-6 h-11 md:h-13 items-center overflow-clip pl-4 md:pl-6 pr-1 py-1 rounded-xl md:rounded-2xl shadow-lg shadow-black/15 shrink-0 cursor-pointer group">
      <p className="font-syne font-bold text-xs md:text-sm text-white uppercase tracking-widest">
        Shop Collection
      </p>
      <div className="bg-white flex items-center justify-center size-9 md:size-11 rounded-lg md:rounded-xl">
        <ArrowUpRight className="size-4 md:size-5 group-hover:rotate-45 transition-all duration-300" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="w-full px-4 md:px-0">
      <div className="bg-[#ffcb05] min-h-[400px] md:min-h-130 lg:h-171.25 relative rounded-2xl md:rounded-[28px] w-full overflow-hidden">
        <div className="flex flex-col items-start justify-center min-h-full px-6 md:px-12 lg:px-20 py-10 md:py-16 relative size-full">
          {/* Background Text and Images - Hidden on mobile */}
          <div className="hidden lg:block absolute h-142.5 left-164.75 opacity-40 top-28.75 w-97.75">
            <Image
              alt="Fashion"
              className="object-contain"
              src="/assets/hero-text.png"
              fill
            />
          </div>
          <div className="absolute bg-linear-to-b from-transparent inset-[0_3px_0_-3px] to-white/50 via-40% via-white/10" />
          <div className="hidden md:block absolute h-[300px] md:h-[400px] lg:h-142.5 right-0 md:right-4 lg:left-220 top-1/2 -translate-y-1/2 lg:translate-y-0 lg:top-28.75 w-[200px] md:w-[280px] lg:w-137.25">
            <Image alt="Model" className="object-contain" src="/assets/hero-model.png" fill />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-4 md:gap-6 items-start w-full md:w-96 lg:w-109 z-10">
            <CollectionBadge />
            <div className="flex flex-col gap-3 md:gap-4 items-start">
              <h1 className="font-syne font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900">
                Elevate Your
                <br />
                Everyday.
              </h1>
              <div className="max-w-xs md:max-w-md text-sm md:text-base text-neutral-900/85 font-syne leading-6 md:leading-7">
                <p>Discover refined textures and minimal silhouettes</p>
                <p>designed for the modern lifestyle.</p>
              </div>
            </div>
            <ShopLink />
          </div>
        </div>
      </div>
    </section>
  );
}
