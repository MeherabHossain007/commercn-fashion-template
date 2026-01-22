import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shared/product-card";

// Placeholder product data - replace with actual images when available
const products = [
    {
        id: 1,
        image: "/assets/jacket.png",
        category: "Outerwear",
        title: "Technical Overshirt",
        price: "$185",
    },
    {
        id: 2,
        image: "/assets/dress.png",
        category: "Luxury Fashion",
        title: "Chic Formal Gown",
        price: "$250.00",
    },
    {
        id: 3,
        image: "/assets/tee.png",
        category: "Essentials",
        title: "Heavyweight Cotton Tee",
        price: "$45",
    },
    {
        id: 4,
        image: "/assets/sneaker.png",
        category: "Footwear",
        title: "Urban Runner",
        price: "$130",
    },
];

export default function Product() {
    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-6 lg:px-0 py-12 md:py-16">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
                <div className="flex flex-col gap-3">
                    <p className="font-syne font-semibold text-sm text-neutral-400 uppercase tracking-[2px]">
                        Curated Selection
                    </p>
                    <div className="flex flex-col gap-1">
                        <h2 className="font-syne font-bold text-2xl md:text-4xl text-neutral-900">
                            Editor&apos;s Picks
                        </h2>
                        <p className="font-syne text-sm md:text-base text-neutral-600">
                            Handpicked essentials for the season ahead.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="flex items-center gap-4 py-4 px-6 rounded-2xl hover:bg-neutral-100 transition-colors group self-start md:self-auto"
                >
                    <span className="font-syne font-bold text-base text-neutral-900">
                        View All Products
                    </span>
                    <ArrowRight className="size-6 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4 md:gap-6">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        image={product.image}
                        category={product.category}
                        title={product.title}
                        price={product.price}
                    />
                ))}
            </div>
        </section>
    );
}