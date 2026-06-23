"use client";

import { useState, memo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, Shirt, Briefcase, Circle, Layers, Mountain, Sparkles, Waves, Square, Sun, Star, Snowflake, Leaf, Droplet, Users, Dumbbell, PartyPopper, GraduationCap } from "lucide-react";
import { ProductCard } from "@/components/shared/product-card";
import { products } from "@/lib/products";

const I = { Shirt, Briefcase, Circle, Layers, Mountain, Sparkles, Waves, Square, Sun, Star, Snowflake, Leaf, Droplet, Users, Dumbbell, PartyPopper, GraduationCap };
const F = {
    tops: ["All Clothing:Shirt", "Casual Shirts:Shirt", "Formal Pants:Briefcase", "Denim Jeans:Circle", "Lightweight Jackets:Layers", "Activewear:Mountain"],
    texture: ["All Textures:Layers", "Soft:Sparkles", "Fluid:Waves", "Smooth:Circle", "Structured:Square", "Rough:Mountain"],
    season: ["All Seasons:Sun", "Eternal:Star", "Winter:Snowflake", "Autumn:Leaf", "Transitional:Droplet"],
    styles: ["All Styles:Users", "Casual:Shirt", "Gym:Dumbbell", "Party:PartyPopper", "Formal:GraduationCap"]
};
const SORT = ["FEATURED", "PRICE: LOW TO HIGH", "PRICE: HIGH TO LOW", "NEWEST", "BEST SELLING"];
type K = keyof typeof F;

const Chip = memo(({ item, active, onClick }: { item: string; active: boolean; onClick: () => void }) => {
    const [l, k] = item.split(":") as [string, keyof typeof I], Icon = I[k];
    return <button onClick={onClick} className={`flex items-center gap-3 px-5 py-3 rounded-xl text-xs font-bold uppercase transition-colors ${active ? "bg-secondary text-white" : "bg-card text-text-primary hover:bg-accent-foreground"}`}><Icon className="size-4" /> {l}</button>;
});
Chip.displayName = "Chip";

function ShopContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [f, setF] = useState<Record<K, string>>({ tops: "All Clothing", texture: "All Textures", season: "All Seasons", styles: "All Styles" });
    const [sort, setSort] = useState("FEATURED");
    const [showSort, setShowSort] = useState(false);
    const [show, setShow] = useState(true);
    const [vis, setVis] = useState(true);
    const [pg, setPg] = useState(1);

    useEffect(() => {
        const styleQuery = searchParams.get("style");
        const sortQuery = searchParams.get("sort");

        let formatted = "All Styles";
        if (styleQuery) {
            formatted = styleQuery.charAt(0).toUpperCase() + styleQuery.slice(1).toLowerCase();
        }

        let matchingSort = "FEATURED";
        if (sortQuery) {
            const match = SORT.find(o => o.replace(/\s+/g, "").replace(":", "").toLowerCase() === sortQuery.toLowerCase()) || SORT.find(o => o.toLowerCase() === sortQuery.toLowerCase());
            if (match) matchingSort = match;
        }

        const timer = setTimeout(() => {
            setF(prev => ({ ...prev, styles: formatted }));
            setSort(matchingSort);
        }, 0);

        return () => clearTimeout(timer);
    }, [searchParams]);

    const toggle = () => show ? (setVis(false), setTimeout(() => setShow(false), 100)) : (setShow(true), setTimeout(() => setVis(true), 10));
    
    const setChipValue = (k: K, v: string) => {
        if (k === "styles") {
            const params = new URLSearchParams(searchParams.toString());
            if (v === "All Styles") {
                params.delete("style");
            } else {
                params.set("style", v);
            }
            router.push(`/shop?${params.toString()}`);
        } else {
            setF(p => ({ ...p, [k]: v }));
        }
        setPg(1);
    };

    const categoryQuery = searchParams.get("category");

    const filtered = products.filter(p => {
        // 1. URL category parameter
        if (categoryQuery && p.category.toLowerCase() !== categoryQuery.toLowerCase()) {
            return false;
        }

        // 2. Tops filter
        if (f.tops !== "All Clothing" && p.clothingType !== f.tops) {
            return false;
        }

        // 3. Texture filter
        if (f.texture !== "All Textures" && p.texture !== f.texture) {
            return false;
        }

        // 4. Season filter
        if (f.season !== "All Seasons" && p.season !== f.season) {
            return false;
        }

        // 5. Style filter
        if (f.styles !== "All Styles" && p.style !== f.styles) {
            return false;
        }

        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sort.includes("LOW")) return a.priceNum - b.priceNum;
        if (sort.includes("HIGH")) return b.priceNum - a.priceNum;
        if (sort === "NEWEST") return b.rating - a.rating; // sort by highest rating or newness criteria
        if (sort === "BEST SELLING") return b.reviews - a.reviews;
        return 0; // FEATURED
    });

    const pages = Math.ceil(sorted.length / 6);
    const items = sorted.slice((pg - 1) * 6, pg * 6);

    return (
        <main className="max-w-[1384px] mx-auto px-4 md:px-0 pt-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="font-bold text-3xl md:text-4xl text-text-primary">The Universe</h1>
                    <p className="text-text-secondary mt-1">Handpicked essentials for the season ahead.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={toggle} className={`px-5 py-3 rounded-xl flex items-center gap-2 font-bold text-sm transition-colors ${show ? "bg-secondary text-white" : "bg-accent text-text-primary hover:bg-neutral-200"}`}>
                        <SlidersHorizontal className="size-4" /> FILTER
                    </button>
                    <div className="relative">
                        <button onClick={() => setShowSort(!showSort)} className="bg-accent text-text-primary px-5 py-3 rounded-xl flex items-center gap-2 font-bold text-sm hover:bg-neutral-200 transition-colors">
                            <ArrowUpDown className="size-4" /> {sort} <ChevronDown className={`size-4 transition-transform ${showSort ? "rotate-180" : ""}`} />
                        </button>
                        {showSort && <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-lg border border-neutral-200 py-2 min-w-48 z-50">
                            {SORT.map(o => <button key={o} onClick={() => { setSort(o); setShowSort(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-accent ${sort === o ? "font-bold text-secondary" : "text-text-primary"}`}>{o}</button>)}
                        </div>}
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                {show && <aside className={`w-full lg:w-[30%] shrink-0 transition-all duration-300 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
                    <div className="p-6 bg-accent rounded-4xl space-y-6">
                        {(["tops", "texture", "season", "styles"] as K[]).map(k => (
                            <div key={k} className="space-y-4">
                                <h3 className="font-bold text-base text-text-primary pt-6 first:pt-0 capitalize">{k}</h3>
                                <div className="flex flex-wrap gap-3">{F[k].map(i => <Chip key={i} item={i} active={f[k] === i.split(":")[0]} onClick={() => setChipValue(k, i.split(":")[0])} />)}</div>
                            </div>
                        ))}
                    </div>
                </aside>}

                <div className="flex-1 transition-all duration-500">
                    {categoryQuery && (
                        <div className="mb-6 flex items-center gap-2 bg-neutral-100 border border-neutral-200 px-4 py-2.5 rounded-2xl w-fit">
                            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Category: {categoryQuery}</span>
                            <button
                                onClick={() => {
                                    const params = new URLSearchParams(searchParams.toString());
                                    params.delete("category");
                                    router.push(`/shop?${params.toString()}`);
                                }}
                                className="size-5 bg-white border border-neutral-300 rounded-full flex items-center justify-center text-[10px] font-bold hover:bg-neutral-800 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>
                    )}

                    {items.length > 0 ? (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {items.map(p => <ProductCard key={p.id} {...p} />)}
                        </div>
                    ) : (
                        <div className="py-24 text-center bg-accent rounded-4xl">
                            <p className="text-text-secondary font-medium">No products match your selected filters.</p>
                            <button
                                onClick={() => {
                                    setF({ tops: "All Clothing", texture: "All Textures", season: "All Seasons", styles: "All Styles" });
                                    router.push("/shop");
                                }}
                                className="mt-4 px-6 py-2.5 bg-secondary text-white font-bold text-sm rounded-xl hover:bg-neutral-800 transition-colors"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    )}

                    {pages > 1 && <div className="flex items-center justify-center gap-2 mt-10">
                        <button onClick={() => setPg(p => Math.max(1, p - 1))} disabled={pg === 1} className="size-10 rounded-xl flex items-center justify-center bg-accent hover:bg-neutral-200 disabled:opacity-50 transition-colors"><ChevronLeft className="size-5" /></button>
                        {Array.from({ length: pages }, (_, i) => <button key={i} onClick={() => setPg(i + 1)} className={`size-10 rounded-xl font-bold text-sm transition-colors ${pg === i + 1 ? "bg-secondary text-white" : "bg-accent hover:bg-neutral-200 text-text-primary"}`}>{i + 1}</button>)}
                        <button onClick={() => setPg(p => Math.min(pages, p + 1))} disabled={pg === pages} className="size-10 rounded-xl flex items-center justify-center bg-accent hover:bg-neutral-200 disabled:opacity-50 transition-colors"><ChevronRight className="size-5" /></button>
                    </div>}
                </div>
            </div>
        </main>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="max-w-[1384px] mx-auto px-4 md:px-0 pt-32 text-center text-text-secondary">Loading Shop...</div>}>
            <ShopContent />
        </Suspense>
    );
}
