"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowRight, RotateCcw, Check } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { motion } from "framer-motion";

const CornerButton = ({ icon: Icon }: { icon: typeof ArrowUpRight }) => (
    <div className="absolute top-0 right-0 bg-secondary size-20 md:size-24 rounded-bl-4xl flex items-center justify-center opacity-0 -translate-y-4 translate-x-4 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300">
        <Icon className="size-6 md:size-8 text-white" strokeWidth={2} />
    </div>
);

export default function Standard() {
    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
            <div className="flex flex-col items-center mb-12 md:mb-16 text-center">
                <h2 className="font-bold text-3xl md:text-4xl text-text-primary">The Standard</h2>
                <p className="text-sm md:text-base text-text-secondary mt-3 max-w-sm">
                    Defining the new rules of luxury through four non-negotiable principles.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {/* 10-Year Durability */}
                <motion.div
                    className="relative rounded-4xl overflow-hidden bg-primary p-8 md:p-12 h-80 md:h-96 flex flex-col justify-between cursor-pointer group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0 }}
                >
                    <div>
                        <p className="font-bold text-xs md:text-sm uppercase tracking-wider mb-2">Durability</p>
                        <p className="font-bold text-4xl md:text-6xl leading-none">10-Year</p>
                    </div>
                    <div className="border-t border-black pt-6 flex justify-between items-start gap-4">
                        <p className="text-sm md:text-lg max-w-3/4">
                            Our guarantee. If it tears, breaks, or fades within a decade, we repair it for free.
                        </p>
                        <ActionButton label="Read Policy" className="px-4 py-2.5" />
                    </div>
                    <CornerButton icon={ArrowUpRight} />
                </motion.div>

                {/* 0% Virgin Plastic */}
                <motion.div
                    className="relative rounded-4xl overflow-hidden h-80 md:h-96 cursor-pointer group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <Image src="/assets/packaging.png" alt="Sustainable Packaging" fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-8 md:bottom-12 left-8 md:left-12 text-white">
                        <p className="text-3xl md:text-4xl leading-none">0%</p>
                        <p className="font-bold text-3xl md:text-4xl leading-none mb-2">Virgin Plastic</p>
                        <p className="text-sm md:text-base text-neutral-300">From button to packaging.</p>
                    </div>
                </motion.div>

                {/* 365 Home Trial */}
                <motion.div
                    className="relative rounded-4xl overflow-hidden bg-neutral-100 h-80 md:h-96 flex flex-col items-center justify-center p-8 text-center cursor-pointer group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                        <span className="text-[180px] md:text-[280px] text-neutral-500 leading-none font-bold">365</span>
                    </div>
                    <div className="z-10 relative">
                        <h3 className="font-bold text-3xl md:text-4xl mb-3">Home Trial</h3>
                        <p className="text-sm text-text-secondary max-w-xs">
                            Wear it. Wash it. Live in it. If you don&apos;t love it after a year, send it back.
                        </p>
                    </div>
                    <CornerButton icon={RotateCcw} />
                </motion.div>

                {/* Radical Traceability */}
                <motion.div
                    className="bg-accent rounded-4xl p-8 md:p-12 flex flex-col justify-between min-h-96 relative overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    {/* Background Factory Image with Overlay */}
                    <div className="absolute right-0 top-0 w-3/4 h-full">
                        <img src="/assets/factory.png" className="w-full h-full object-cover opacity-20" alt="Factory" />
                        <div className="absolute inset-0 bg-linear-to-l from-transparent to-accent" />
                    </div>

                    <div className="relative z-10">
                        <span className="font-bold text-xs uppercase tracking-wider text-text-accent block mb-4">
                            Sourcing
                        </span>
                        <h3 className="font-bold text-4xl text-text-primary mb-6 max-w-xs">
                            Radical Traceability
                        </h3>
                        <p className="text-text-secondary max-w-xs">
                            Scan the QR code on any garment to see the farm, the mill, and the tailor behind it.
                        </p>
                    </div>

                    <div className=" flex justify-between">
                        <button className="relative z-10 mt-8 flex items-center gap-2 font-bold text-text-primary hover:gap-4 transition-all">
                            View Supply Chain Map <ArrowRight className="size-4" />
                        </button>
                        <div className="relative z-10 mt-8">
                            <div className="bg-white/80 backdrop-blur rounded-2xl p-4 inline-flex items-center gap-3 shadow-sm border border-neutral-100">
                                <div className="size-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                                    <Check className="size-4" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-text-accent uppercase">Certified</div>
                                    <div className="font-bold text-text-primary">GOTS Organic</div>
                                </div>
                            </div>
                        </div>
                    </div>


                </motion.div>
            </div>
        </section>
    );
}
