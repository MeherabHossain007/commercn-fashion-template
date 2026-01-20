import Image from "next/image";
import { Plus, ArrowRight } from "lucide-react";

// Placeholder product data - replace with actual images when available
const products = [
    {
        id: 1,
        image: "/assets/products/jacket.jpg",
        category: "Outerwear",
        title: "Technical Overshirt",
        price: "$185",
    },
    {
        id: 2,
        image: "/assets/products/bag.jpg",
        category: "Luxury Fashion",
        title: "Chic Formal Gown",
        price: "$250.00",
    },
    {
        id: 3,
        image: "/assets/products/tee.jpg",
        category: "Essentials",
        title: "Heavyweight Cotton Tee",
        price: "$45",
    },
    {
        id: 4,
        image: "/assets/products/sneaker.jpg",
        category: "Footwear",
        title: "Urban Runner",
        price: "$130",
    },
];

function ProductCard({
    image,
    category,
    title,
    price,
}: {
    image: string;
    category: string;
    title: string;
    price: string;
}) {
    return (
        <div className="bg-neutral-100 flex-1 rounded-3xl cursor-pointer group hover:shadow-sm transition-all duration-300">
            <div className="flex flex-col gap-4 p-3">
                {/* Image Container */}
                <div className="bg-linear-to-b from-neutral-100 to-neutral-200 h-[280px] md:h-[360px] rounded-2xl overflow-hidden relative">
                    <div className="relative size-full bg-neutral-200">
                        <Image
                            alt={title}
                            src={image}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    {/* Quick Add Button - Appears on Hover */}
                    <button
                        type="button"
                        className="absolute bottom-0 right-0 bg-secondary size-14 md:size-15 rounded-tl-2xl flex items-center justify-center hover:bg-neutral-800 transition-all duration-300 opacity-0 translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                    >
                        <Plus className="size-6 md:size-7 text-white" strokeWidth={2.3} />
                    </button>
                </div>

                {/* Product Info */}
                <div className="px-1 flex flex-col gap-1">
                    <p className="font-syne text-xs md:text-sm text-neutral-400 uppercase tracking-wide">
                        {category}
                    </p>
                    <h3 className="font-syne font-bold text-base md:text-lg text-neutral-900">
                        {title}
                    </h3>
                    <p className="font-syne font-semibold text-base md:text-lg text-neutral-600">
                        {price}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function Product() {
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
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