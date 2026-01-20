"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Compass, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = ["New Arrivals", "Collections", "Essentials", "Journal"];

const IconBtn = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <Button type="button" variant="ghost" size="icon-lg" className={`rounded-2xl group ${className}`}>
    {children}
  </Button>
);

const ActionBtn = ({ label, icon, variant = "primary", className = "" }: { label: string; icon: ReactNode; variant?: "primary" | "secondary"; className?: string }) => (
  <Button type="button" variant={variant === "primary" ? "default" : "secondary"} className={`gap-2.5 rounded-lg px-4 py-2.5 text-xs font-bold uppercase ${className}`}>
    <span className="size-3.5">{icon}</span>
    {label}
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
      <header className={`flex h-14 md:h-16 items-center justify-between left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-303.5 max-w-full px-4 md:px-8 lg:px-16 z-50 transition-all duration-500 ease-out ${isSticky ? "fixed top-7 rounded-4xl bg-white/85 backdrop-blur-lg shadow-sm" : "absolute top-2 md:top-6 rounded-b-4xl bg-white"}`}>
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
          <ActionBtn label="Shop" icon={<Compass className="size-3.5" />} />
          <IconBtn><Search className="size-5 text-text-accent group-hover:text-text-primary" /></IconBtn>
          <IconBtn className="hidden lg:flex"><Heart className="size-5 text-text-accent group-hover:text-text-primary" /></IconBtn>
          <IconBtn className="hidden lg:flex"><User className="size-5 text-text-accent group-hover:text-text-primary" /></IconBtn>
          <ActionBtn label="Bag" icon={<ShoppingBag className="size-3.5" />} variant="secondary" />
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
            <ActionBtn label="Shop" icon={<Compass className="size-3.5" />} className="flex-1 justify-center" />
            <ActionBtn label="Bag" icon={<ShoppingBag className="size-3.5" />} variant="secondary" className="flex-1 justify-center" />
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
