"use client";

import { Truck, RotateCcw, ShieldCheck, Leaf, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { ActionButton } from "@/components/shared/action-button";
import { Input } from "../ui/input";

const features = [
    { icon: Truck, title: "Free Shipping", sub: "On all global orders over $200" },
    { icon: RotateCcw, title: "Easy Returns", sub: "30-day window for all items" },
    { icon: ShieldCheck, title: "Lifetime Care", sub: "Free repairs on all knits" },
    { icon: Leaf, title: "Carbon Neutral", sub: "Every shipment is offset" },
];

const links = {
    Shop: [
        { label: "New Arrivals", href: "/shop?sort=NEWEST" },
        { label: "Collections", href: "/shop?category=Luxury%20Fashion" },
        { label: "Best Sellers", href: "/shop?sort=BEST%20SELLING" },
        { label: "Sale", href: "/shop" }
    ],
    Company: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Sustainability", href: "#" },
        { label: "Press", href: "#" }
    ],
    Support: [
        { label: "Contact", href: "#" },
        { label: "Shipping", href: "#" },
        { label: "Returns", href: "#" },
        { label: "FAQ", href: "#" }
    ],
    "Follow Us": [
        { label: "Instagram", href: "#" },
        { label: "Twitter", href: "#" },
        { label: "Facebook", href: "#" },
        { label: "Pinterest", href: "#" }
    ],
};

const Feature = ({ icon: Icon, title, sub }: { icon: LucideIcon; title: string; sub: string }) => (
    <div className="flex-1 flex flex-col items-center gap-3 text-center">
        <div className="bg-card size-16 rounded-full flex items-center justify-center"><Icon className="size-7 text-text-primary" /></div>
        <h4 className="font-medium text-lg md:text-2xl text-text-primary">{title}</h4>
        <p className="text-sm md:text-base text-text-secondary">{sub}</p>
    </div>
);

const LinkCol = ({ title, items }: { title: string; items: { label: string; href: string }[] }) => (
    <div>
        <h4 className="font-bold text-xs text-text-primary uppercase mb-5 tracking-widest">{title}</h4>
        <ul className="flex flex-col gap-3">
            {items.map(item => (
                <li key={item.label}>
                    <Link href={item.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                        {item.label}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

export default function Footer() {
    return (
        <footer className="w-full">
            <div className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
                <div className="bg-neutral-100 rounded-[28px] md:rounded-[40px] py-12 md:py-24 px-6 md:px-28">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {features.map(f => <Feature key={f.title} {...f} />)}
                    </div>
                </div>
            </div>

            <div className="w-full max-w-[1384px] mx-auto p-[0_64px_64px_0] bg-accent rounded-4xl">
                <div className="flex flex-col lg:flex-row gap-8 justify-between">
                    <div className="bg-secondary rounded-[26px_0_26px_0] p-8 md:p-16 w-full lg:w-fit">
                        <h2 className="font-bold text-2xl md:text-4xl text-white mb-4">Join the Community</h2>
                        <p className="text-sm md:text-base text-neutral-400 mb-8 max-w-md">Get early access to exclusive drops, curated edits, and studio notes. No spam, ever.</p>
                        <div className="flex gap-4 max-w-md">
                            <Input type="email" placeholder="Enter your email address" className="flex-1 h-12 md:h-14 rounded-lg bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500" />
                            <ActionButton label="Subscribe" variant="white" size="sm" />
                        </div>
                    </div>
                    <div className="hidden lg:grid grid-cols-4 gap-12 py-16 ml-auto">
                        {Object.entries(links).map(([t, l]) => <LinkCol key={t} title={t} items={l} />)}
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-16 pl-16 text-text-accent text-sm">
                    <p>© 2025 Aether Conscious Wear.</p>
                    <div className="flex gap-6">{["Privacy", "Terms", "Legal"].map(l => <Link key={l} href="#" className="hover:text-text-primary transition-colors">{l}</Link>)}</div>
                </div>
            </div>
        </footer>
    );
}
