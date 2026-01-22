"use client";

import { Truck, RotateCcw, ShieldCheck, Leaf, Send, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ActionButton } from "@/components/shared/action-button";

// Data
const features = [
    { icon: Truck, title: "Free Shipping", subtitle: "On all global orders over $200" },
    { icon: RotateCcw, title: "Easy Returns", subtitle: "30-day window for all items" },
    { icon: ShieldCheck, title: "Lifetime Care", subtitle: "Free repairs on all knits" },
    { icon: Leaf, title: "Carbon Neutral", subtitle: "Every shipment is offset" },
];

const footerLinks = {
    Shop: ["New Arrivals", "Collections", "Best Sellers", "Sale"],
    Company: ["About Us", "Careers", "Sustainability", "Press"],
    Support: ["Contact", "Shipping", "Returns", "FAQ"],
    "Follow Us": ["Instagram", "Twitter", "Facebook", "Pinterest"],
};

const legalLinks = ["Privacy", "Terms", "Legal"];

// Components
function Feature({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle: string }) {
    return (
        <div className="flex-1 flex flex-col items-center gap-3 text-center">
            <div className="bg-card size-16 rounded-full flex items-center justify-center">
                <Icon className="size-7 text-text-primary" />
            </div>
            <h4 className="font-medium text-lg md:text-2xl text-text-primary">{title}</h4>
            <p className="text-sm md:text-base text-text-secondary">{subtitle}</p>
        </div>
    );
}

function LinkColumn({ title, links }: { title: string; links: string[] }) {
    return (
        <div>
            <h4 className="font-bold text-xs text-text-primary uppercase mb-5 tracking-widest">{title}</h4>
            <ul className="flex flex-col gap-3">
                {links.map((link) => (
                    <li key={link}>
                        <Link href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                            {link}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="w-full">
            {/* Features */}
            <div className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
                <div className="bg-neutral-100 rounded-[28px] md:rounded-[40px] py-12 md:py-24 px-6 md:px-28">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {features.map((f) => (
                            <Feature key={f.title} icon={f.icon} title={f.title} subtitle={f.subtitle} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Newsletter & Links */}
            <div className="w-full max-w-[1384px] mx-auto p-[0_64px_64px_0] bg-accent rounded-4xl">
                <div className="flex flex-col lg:flex-row gap-8 justify-between">
                    {/* Newsletter */}
                    <div className="bg-secondary rounded-[26px_0_26px_0] p-8 md:p-16 w-full lg:w-fit">
                        <h2 className="font-bold text-2xl md:text-4xl text-white mb-4">Join the Community</h2>
                        <p className="text-sm md:text-base text-neutral-400 mb-8 max-w-md">
                            Get early access to exclusive drops, curated edits, and studio notes. No spam, ever.
                        </p>
                        <div className="flex gap-4 max-w-md">
                            <Input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 h-12 md:h-14 rounded-lg bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500"
                            />
                            <ActionButton label="Subscribe" variant="white" className="px-4" />
                        </div>
                    </div>

                    {/* Links */}
                    <div className="hidden lg:grid grid-cols-4 gap-12 py-16 ml-auto">
                        {Object.entries(footerLinks).map(([title, links]) => (
                            <LinkColumn key={title} title={title} links={links} />
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-16 pl-16 text-text-accent text-sm">
                    <p>© 2025 Aether Conscious Wear.</p>
                    <div className="flex gap-6">
                        {legalLinks.map((link) => (
                            <Link key={link} href="#" className="hover:text-text-primary transition-colors">
                                {link}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
