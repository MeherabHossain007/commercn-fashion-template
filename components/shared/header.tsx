"use client";

import { useState, useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Heart, User, Compass, Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionButton } from "./action-button";
import { useCart } from "@/contexts/cart-context";

const NAV = [
  { label: "New Arrivals", href: "/shop?sort=NEWEST" },
  { label: "Collections", href: "/shop?category=Luxury%20Fashion" },
  { label: "Essentials", href: "/shop?category=Essentials" },
  { label: "Journal", href: "/journal" }
];

const IconBtn = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <Button type="button" variant="ghost" size="icon-lg" className={`rounded-2xl group ${className}`}>{children}</Button>
);

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();
  const isHome = pathname === "/";
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    const onScroll = () => setSticky(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navTo = (path: string) => { setMenuOpen(false); router.push(path); };
  const iconClass = "size-5 text-text-accent group-hover:text-text-primary transition-all duration-300";
  const bagLabel = mounted && totalItems > 0 ? `Bag (${totalItems})` : "Bag";

  return (
    <>
      <header className={`flex h-14 md:h-16 items-center justify-between left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-303.5 max-w-full px-4 md:px-8 lg:px-16 z-50 ${sticky || !isHome ? "fixed top-7 rounded-4xl bg-white/85 backdrop-blur-lg shadow-sm animate-header-slide-in" : "absolute top-2 md:top-6 rounded-b-4xl bg-white"}`}>
        <Link href="/" className="font-bold text-lg md:text-xl">CommerCN</Link>

        <nav className="hidden lg:flex gap-4">
          {NAV.map(item => <Link key={item.label} href={item.href} className="text-sm py-1 px-2 rounded-md font-medium text-text-secondary hover:text-text-primary hover:bg-accent transition-all duration-200">{item.label}</Link>)}
        </nav>

        <div className="hidden md:flex gap-1 items-center">
          <ActionButton label="Shop" icon={<Compass className="size-3.5" />} variant="primary" onClick={() => navTo("/shop")} />
          <IconBtn><Search className={`${iconClass} group-hover:scale-110`} /></IconBtn>
          <IconBtn className="hidden lg:flex"><Heart className={`${iconClass} group-hover:scale-110`} /></IconBtn>
          <IconBtn className="hidden lg:flex"><User className={`${iconClass} group-hover:-translate-y-0.5`} /></IconBtn>
          <ActionButton label={bagLabel} icon={<ShoppingBag className="size-3.5" />} onClick={() => navTo("/bag")} />
        </div>

        <div className="flex md:hidden gap-2 items-center">
          <IconBtn><Search className="size-5 text-text-accent" /></IconBtn>
          <Button type="button" variant="ghost" size="icon-lg" className="rounded-2xl" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 bg-white z-40 pt-20 px-6 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV.map(item => <Link key={item.label} href={item.href} className="text-lg py-3 px-4 rounded-xl font-medium text-neutral-900 hover:bg-accent transition-all duration-200" onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          </nav>
          <div className="flex gap-3 mt-6">
            <ActionButton label="Shop" icon={<Compass />} onClick={() => navTo("/shop")} />
            <ActionButton label={bagLabel} icon={<ShoppingBag />} onClick={() => navTo("/bag")} />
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
