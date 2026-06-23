"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Star, Truck, Clock, Leaf, ShoppingCart, ChevronLeft, ChevronRight, Minus, Plus, ArrowLeft, Scissors, MapPin, Ruler } from "lucide-react";
import { getProductById } from "@/lib/products";
import { ActionButton } from "@/components/shared/action-button";
import { useCart } from "@/contexts/cart-context";

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const product = getProductById(params.id as string);

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState("M");
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product.id, selectedSize, quantity);
            router.push("/bag");
        }
    };

    const handleProceedToCheckout = () => {
        if (product) {
            addToCart(product.id, selectedSize, quantity);
            router.push("/checkout");
        }
    };

    if (!product) {
        return (
            <main className="max-w-[1384px] mx-auto px-4 md:px-0 pt-32">
                <Link href="/shop" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-6">
                    <ArrowLeft className="size-4" /> Back to Shop
                </Link>
                <h1 className="font-bold text-2xl">Product not found</h1>
            </main>
        );
    }

    const images = product.images;
    const nextImage = () => setSelectedIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <main className="max-w-[1384px] mx-auto px-4 md:px-0 pt-32 pb-16">
            <Link href="/shop" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-8 transition-colors">
                <ArrowLeft className="size-4" /> Back to Shop
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left: Gallery */}
                <div className="flex flex-col gap-4">
                    <div className="relative aspect-square w-full bg-accent rounded-3xl overflow-hidden group">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="relative w-full h-full"
                            >
                                <Image src={images[selectedIndex]} alt={product.title} fill className="object-cover" />
                            </motion.div>
                        </AnimatePresence>

                        {/* Nav Buttons */}
                        <div className="absolute bottom-0 right-0 flex rounded-tl-2xl overflow-hidden">
                            <button onClick={prevImage} className="size-16 bg-secondary flex items-center justify-center hover:bg-neutral-800 transition-colors">
                                <ChevronLeft className="size-6 text-white" />
                            </button>
                            <button onClick={nextImage} className="size-16 bg-secondary flex items-center justify-center hover:bg-neutral-800 transition-colors">
                                <ChevronRight className="size-6 text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Thumbnails */}
                    <div className="grid grid-cols-4 gap-3">
                        {images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedIndex(idx)}
                                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all relative bg-accent ${selectedIndex === idx ? "border-secondary" : "border-transparent hover:border-neutral-300"}`}
                            >
                                <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Info */}
                <div className="flex flex-col gap-6">
                    {/* Badge & Title */}
                    <div className="flex flex-col gap-4">
                        <span className="bg-accent px-3 py-1.5 rounded-lg text-xs font-bold uppercase w-fit">{product.category}</span>
                        <h1 className="font-bold text-4xl lg:text-5xl text-text-primary tracking-tight">{product.title}</h1>
                        <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => <Star key={i} className={`size-4 ${i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-neutral-300"}`} />)}
                            </div>
                            <span className="text-sm text-text-secondary">({product.reviews} reviews)</span>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-3xl text-text-primary">{product.price}</span>
                        {product.originalPrice && (
                            <>
                                <span className="text-lg text-text-secondary line-through">${product.originalPrice}</span>
                                <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">{product.discount}% OFF</span>
                            </>
                        )}
                    </div>

                    <p className="text-text-secondary max-w-md leading-relaxed">{product.description}</p>

                    <div className="h-px bg-border w-full" />

                    {/* Color */}
                    <div className="flex flex-col gap-3">
                        <span className="font-bold text-sm">Color: {product.colors[selectedColor].name}</span>
                        <div className="flex gap-3">
                            {product.colors.map((color, idx) => (
                                <button
                                    key={color.name}
                                    onClick={() => setSelectedColor(idx)}
                                    className="size-10 rounded-full transition-transform active:scale-95"
                                    style={{
                                        backgroundColor: color.value,
                                        boxShadow: selectedColor === idx ? `0 0 0 2px white, 0 0 0 4px ${color.value}` : "none"
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Size */}
                    <div className="flex flex-col w-fit gap-3">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-sm">Size</span>
                            <button className="text-xs text-text-primary font-semibold hover:underline">Size Guide</button>
                        </div>
                        <div className="flex gap-2">
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-10 rounded-lg font-bold text-sm shadow-xs transition-all border ${selectedSize === size ? "bg-secondary text-white border-secondary" : "bg-white text-text-primary border hover:border-secondary"}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex flex-col gap-3">
                        <span className="font-bold text-sm">Quantity</span>
                        <div className="flex items-center gap-3">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="size-10 flex items-center justify-center bg-white border shadow-xs rounded-lg hover:border-secondary transition-colors">
                                <Minus className="size-4" />
                            </button>
                            <span className="w-12 text-center font-bold">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="size-10 flex items-center justify-center bg-white border shadow-xs rounded-lg hover:border-secondary transition-colors">
                                <Plus className="size-4" />
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 h-14 mt-2">
                        <ActionButton label="Add to Cart" icon={<ShoppingCart />} variant="secondary" size="md" className="w-full" onClick={handleAddToCart} />
                        <ActionButton label="Proceed to Checkout" variant="white" size="md" className="w-full" onClick={handleProceedToCheckout} />
                    </div>

                    {/* Delivery Info */}
                    <div className="grid grid-cols-3 gap-4 mt-4">
                        {[
                            { icon: Truck, label: "Free Delivery" },
                            { icon: Clock, label: "5-7 Days" },
                            { icon: Leaf, label: "Carbon Neutral" }
                        ].map(({ icon: Icon, label }) => (
                            <div key={label} className="bg-accent rounded-xl p-4 flex flex-col items-center gap-3">
                                <Icon className="size-5 text-text-secondary" />
                                <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-4 mt-4">
                        {[
                            { icon: Scissors, label: "Composition", value: product.details.composition },
                            { icon: MapPin, label: "Origin", value: product.details.origin },
                            { icon: Ruler, label: "Fit", value: product.details.fit }
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex flex-col gap-1.5">
                                <div className="flex items-center gap-2.5 text-text-accent">
                                    <Icon className="size-3.5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
                                </div>
                                <p className="text-base text-text-primary pl-6">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
