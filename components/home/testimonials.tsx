"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

// Data
const testimonials = [
    { id: 1, text: "Showcase customer testimonials that build trust and inspire confidence in your products.", name: "Sarah M.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
    { id: 2, text: "The quality of the service exceeded my expectations. I highly recommend them to everyone.", name: "John D.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
    { id: 3, text: "Absolutely stunning designs and flawless execution. A truly premium experience.", name: "Emily R.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80" },
];

const brands = ["/brand-logo-1.svg", "/brand-logo-2.svg", "/brand-logo-3.svg", "/brand-logo-4.svg", "/brand-logo-5.svg"];

const StarRating = () => (
    <div className="flex gap-1">
        {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-[#F09B83] text-[#F09B83]" />)}
    </div>
);

const BrandMarquee = () => (
    <div className="w-full bg-secondary py-6 md:py-8 overflow-hidden rounded-b-2xl md:rounded-b-4xl">
        <div className="flex overflow-hidden relative w-full">
            <motion.div
                className="flex items-center gap-16 md:gap-24 shrink-0"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            >
                {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
                    <img key={i} src={brand} alt="Brand logo" className="h-5 md:h-7 w-auto brightness-0 invert shrink-0" />
                ))}
            </motion.div>
        </div>
    </div>
);

const NavButton = ({ onClick, direction }: { onClick: () => void; direction: "prev" | "next" }) => (
    <button
        onClick={onClick}
        className="size-16 md:size-20 bg-secondary flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer"
        aria-label={`${direction === "prev" ? "Previous" : "Next"} testimonial`}
    >
        {direction === "prev" ? <ArrowLeft className="size-5 md:size-7 text-white" /> : <ArrowRight className="size-5 md:size-7 text-white" />}
    </button>
);

export default function Testimonials() {
    const [index, setIndex] = useState(0);
    const { id, text, name, avatar } = testimonials[index];

    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
            <div className="bg-accent rounded-2xl md:rounded-4xl overflow-hidden relative">
                {/* Navigation */}
                <div className="absolute top-0 right-0 flex rounded-bl-2xl md:rounded-bl-4xl overflow-hidden z-20">
                    <NavButton onClick={() => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))} direction="prev" />
                    <NavButton onClick={() => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))} direction="next" />
                </div>

                {/* Content */}
                <div className="flex flex-col items-center px-6 md:px-20 pt-16 md:pt-24 pb-10">
                    <div key={id} className="flex flex-col items-center text-center gap-6 max-w-3xl animate-fade-in">
                        <img src="/quote.svg" alt="Quote" className="size-10 md:size-14" />
                        <p className="text-xl md:text-3xl leading-relaxed text-text-primary">&ldquo;{text}&rdquo;</p>
                        <div className="flex flex-col items-center gap-3 mt-2">
                            {/* Avatar with coral ring */}
                            <div className="size-16 md:size-24 rounded-full p-1 bg-[#F09B83]/30">
                                <div className="size-full rounded-full overflow-hidden relative">
                                    <Image src={avatar} alt={name} fill className="object-cover" />
                                </div>
                            </div>
                            <StarRating />
                            <p className="font-bold text-lg md:text-xl text-text-primary">{name}</p>
                        </div>
                    </div>

                    {/* Brands label */}
                    <p className="text-text-accent text-xs md:text-xs font-semibold tracking-widest uppercase mt-10">
                        Brands that teamed up with us
                    </p>
                </div>

                {/* Brand Marquee */}
                <BrandMarquee />
            </div>
        </section>
    );
}
