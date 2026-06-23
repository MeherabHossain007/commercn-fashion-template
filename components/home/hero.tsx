"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { LinkButton } from "../shared/link-button";

function CollectionBadge({ className }: { className?: string }) {
  return (
    <div className={`backdrop-blur bg-white flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full relative ${className ?? ""}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-white/20 pointer-events-none"
      />
      <div className="bg-emerald-400 rounded-sm shrink-0 size-2" />
      <div className="font-semibold text-[10px] md:text-xs tracking-[0.12em] uppercase text-text-primary">
        Autumn Collection 2024
      </div>
    </div>
  );
}



export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="w-full px-4 md:px-0 max-w-346 mx-auto">
      <div className="bg-[#ffcb05] min-h-100 md:min-h-130 lg:h-171.25 relative rounded-2xl md:rounded-[28px] w-full overflow-hidden">
        <div className="flex flex-col items-start justify-center min-h-full px-6 md:px-12 lg:px-20 py-10 md:py-16 relative size-full">
          {/* Background Text and Images - Hidden on mobile */}
          <div className="hidden lg:block absolute h-142.5 left-164.75 top-28.75 w-97.75 animate-fade-in-up">
            <Image
              alt="Fashion"
              className="object-contain animate-pulse-slow"
              src="/assets/Hero-text.png"
              fill
            />
          </div>
          <div className="absolute bg-linear-to-b from-transparent inset-[0_3px_0_-3px] to-white/50 via-40% via-white/10" />
          <div className="hidden md:block absolute h-75 md:h-100 lg:h-142.5 right-0 md:right-4 lg:left-220 top-1/2 -translate-y-1/2 lg:translate-y-0 lg:top-28.75 w-[200px] md:w-[280px] lg:w-137.25 animate-fade-in-right">
            <Image
              alt="Model"
              className="object-contain animate-float"
              src="/assets/Hero-model.png"
              fill
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-4 md:gap-6 items-start w-full md:w-96 lg:w-109 z-10">
            <CollectionBadge
              className={isLoaded ? "animate-stagger-1" : "opacity-0"}
            />
            <div className="flex flex-col gap-3 md:gap-4 items-start">
              <h1
                className={`font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-text-primary ${isLoaded ? "animate-stagger-2" : "opacity-0"}`}
              >
                Elevate Your
                <br />
                Everyday.
              </h1>
              <div
                className={`max-w-xs md:max-w-md text-sm md:text-base text-text-secondary leading-6 md:leading-7 ${isLoaded ? "animate-stagger-3" : "opacity-0"}`}
              >
                <p>Discover refined textures and minimal silhouettes</p>
                <p>designed for the modern lifestyle.</p>
              </div>
            </div>
            <LinkButton
              href="/shop"
              className={isLoaded ? "animate-stagger-4" : "opacity-0"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
