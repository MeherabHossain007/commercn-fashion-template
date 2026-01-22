"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { Search, Heart, User, Compass, Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionButton } from "@/components/shared/action-button";

const NAV_ITEMS = ["New Arrivals", "Collections", "Essentials", "Journal"];

const IconBtn = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <Button type="button" variant="ghost" size="icon-lg" className={`rounded-2xl group ${className}`}>
    {children}
  </Button>
);

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`flex h-14 md:h-16 items-center justify-between left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-303.5 max-w-full px-4 md:px-8 lg:px-16 z-50 ${isSticky ? "fixed top-7 rounded-4xl bg-white/85 backdrop-blur-lg shadow-sm animate-header-slide-in" : "absolute top-2 md:top-6 rounded-b-4xl bg-white"}`}>
        <Link href="/" className="font-bold text-lg md:text-xl">CommerCN</Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-4">
          {NAV_ITEMS.map((item) => (
            <Link key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm py-1 px-2 rounded-md font-medium text-text-secondary hover:text-text-primary hover:bg-accent transition-all duration-200">
              {item}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex gap-1 items-center">
          <ActionButton label="Shop" icon={<Compass className="size-3.5" />} variant="primary" />
          <IconBtn><Search className="size-5 text-text-accent group-hover:text-text-primary transition-all duration-300 group-hover:scale-110" /></IconBtn>
          <IconBtn className="hidden lg:flex"><Heart className="size-5 text-text-accent group-hover:text-text-primary transition-all duration-300 group-hover:scale-110" /></IconBtn>
          <IconBtn className="hidden lg:flex"><User className="size-5 text-text-accent group-hover:text-text-primary transition-all duration-300 group-hover:-translate-y-0.5" /></IconBtn>
          <ActionButton label="Bag" icon={<ShoppingBag className="size-3.5" />} />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden gap-2 items-center">
          <IconBtn><Search className="size-5 text-text-accent" /></IconBtn>
          <Button type="button" variant="ghost" size="icon-lg" className="rounded-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 pt-20 px-6 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-lg py-3 px-4 rounded-xl font-medium text-neutral-900 hover:bg-accent transition-all duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3 mt-6">
            <ActionButton label="Shop" icon={<Compass className="size-3.5" />} className="flex-1 justify-center" />
            <ActionButton label="Bag" icon={<ShoppingBag className="size-3.5" />} />
          </div>
          <div className="flex gap-4 mt-6 justify-center">
            <IconBtn><Heart className="size-6 text-text-accent" /></IconBtn>
            <IconBtn><User className="size-6 text-text-accent" /></IconBtn>
          </div>
        </div>
      )}
    </>
  );
}
