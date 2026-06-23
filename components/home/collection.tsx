"use client";

import Image from "next/image";
import { ProductCard } from "@/components/shared/product-card";
import { LinkButton } from "@/components/shared/link-button";
import { useCart } from "@/contexts/cart-context";
import { useRouter } from "next/navigation";

// Collection items data mapped to product database ids
const collectionItems = [
    {
        id: "sovereign-blazer",
        image: "/assets/blazer.png",
        category: "Luxury Fashion",
        title: "Sovereign Double Breasted Blazer",
        price: "$220",
    },
    {
        id: "cigarette-pant",
        image: "/assets/pant.png",
        category: "Luxury Fashion",
        title: "Cigarette Pant",
        price: "$120",
    },
    {
        id: "georgette-blouse",
        image: "/assets/blouse.png",
        category: "Luxury Fashion",
        title: "Georgette Blouse",
        price: "$120",
    },
];

export default function Collection() {
    const { addToCart } = useCart();
    const router = useRouter();

    const handleAddBundleToCart = () => {
        addToCart("sovereign-blazer", "M", 1);
        addToCart("cigarette-pant", "M", 1);
        addToCart("georgette-blouse", "M", 1);
        router.push("/bag");
    };

    return (
        <section className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch px-4 lg:px-0 py-16 w-full max-w-346 mx-auto">
            {/* Left Large Image */}
            <div className="flex-1 h-96 lg:h-151.5 relative rounded-4xl overflow-hidden bg-[#3d5a9f]">
                {/* Main Image */}
                <Image
                    alt="Royal Blue Edit"
                    src="/assets/blue-edit.png"
                    fill
                    className="object-cover object-top"
                />

                {/* Price Badge */}
                <div className="absolute bg-secondary flex flex-col gap-0.5 items-start justify-center left-0 bottom-0 p-6 rounded-tr-4xl z-20">
                    <p className="font-bold text-sm text-white">Bundle Price</p>
                    <p className="font-bold text-3xl lg:text-4xl text-white">$480</p>
                </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 flex flex-col justify-between gap-8 lg:gap-10">
                {/* Header */}
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                        <p className="font-semibold text-xs text-text-accent tracking-widest uppercase">
                            Featured Set
                        </p>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold text-3xl lg:text-4xl text-text-primary tracking-tight">
                                The Royal Blue Edit
                            </h2>
                            <p className="text-sm lg:text-base text-text-secondary leading-relaxed max-w-sm">
                                A study in contrast. Our latest collection explores the balance between light and dark,
                                featuring structured tailoring and fluid drapes crafted from premium materials.
                            </p>
                        </div>
                    </div>

                    <LinkButton label="Add to Cart" onClick={handleAddBundleToCart} />
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-4 w-full">
                    {collectionItems.map((item) => <ProductCard key={item.title} {...item} />)}
                </div>
            </div>
        </section>
    );
}