"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Check, Gift, ChevronUp } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

const SHIPPING = [
    { id: "standard", name: "Standard Shipping", desc: "5-7 business days • Arrives by Dec 18", price: 12 },
    { id: "express", name: "Express Shipping", desc: "2-3 business days • Arrives by Dec 13", price: 24 },
    { id: "overnight", name: "Overnight Delivery", desc: "Next business day • Arrives by Dec 11", price: 39, badge: "FASTEST" },
];

export function OrderSummary({ subtotal, discount = 0 }: { subtotal: number; discount?: number }) {
    const router = useRouter();
    const [shipping, setShipping] = useState("standard");
    const [promoOpen, setPromoOpen] = useState(true);
    const free = subtotal >= 500;
    const cost = free ? 0 : SHIPPING.find(s => s.id === shipping)?.price || 12;
    const total = subtotal - discount + cost;

    return (
        <div className="space-y-4">
            <div className="mb-12 flex flex-col gap-3">
                <h2 className="font-bold text-2xl">Order Summary</h2>
                <p className="text-xs text-text-secondary uppercase tracking-wider">Review Your Selections</p>
            </div>

            {free ? (
                <div className="bg-white rounded-2xl p-5 flex items-center gap-3">
                    <div className="size-6 bg-green-500 rounded-full flex items-center justify-center shrink-0"><Check className="size-3 text-white" /></div>
                    <div>
                        <p className="font-bold text-lg text-green-500 uppercase">Free Shipping Unlocked</p>
                        <p className="text-sm text-green-500">Enjoy complimentary delivery</p>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-2xl p-6 space-y-3">
                    <h3 className="font-bold text-xl">Shipping Method</h3>
                    <RadioGroup value={shipping} onValueChange={setShipping} className="space-y-2">
                        {SHIPPING.map(opt => (
                            <label key={opt.id} htmlFor={opt.id} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${shipping === opt.id ? "border-secondary bg-accent" : "border-border hover:border-secondary"}`}>
                                <div className="flex items-center gap-3">
                                    <RadioGroupItem value={opt.id} id={opt.id} />
                                    <div className="flex flex-col gap-1">
                                        <span className="font-medium text-lg flex items-center gap-2">
                                            {opt.name}
                                            {opt.badge && <span className="text-[10px] font-bold bg-primary px-2 py-0.5 rounded-full">{opt.badge}</span>}
                                        </span>
                                        <p className="text-sm text-text-secondary">{opt.desc}</p>
                                    </div>
                                </div>
                                <span className="font-bold text-lg">${opt.price}.00</span>
                            </label>
                        ))}
                    </RadioGroup>
                </div>
            )}

            <div className="bg-white rounded-2xl p-5">
                <button onClick={() => setPromoOpen(!promoOpen)} className="flex items-center justify-between w-full">
                    <span className="flex items-center gap-2 font-bold text-sm uppercase"><Gift className="size-4" /> Add Promo Code</span>
                    <ChevronUp className={`size-4 transition-transform ${promoOpen ? "" : "rotate-180"}`} />
                </button>
                <AnimatePresence>
                    {promoOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                            <div className="flex gap-2 mt-4">
                                <Input type="text" label="Enter Code" />
                                <ActionButton label="Apply" variant="secondary" size="sm" className="px-4" />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="bg-white rounded-2xl p-5 space-y-3">
                <div className="flex justify-between text-base"><span className="font-bold">Subtotal</span><span className="font-bold">${subtotal.toLocaleString()}</span></div>
                {discount > 0 && <div className="flex justify-between text-base"><span className="text-text-secondary">Discount</span><span>-${discount}</span></div>}
                <div className="flex justify-between text-base"><span>Shipping</span><span className={free ? "text-green-500" : ""}>{free ? "Complimentary" : `$${cost}`}</span></div>
                <div className="border-t border-border pt-3 flex justify-between items-end">
                    <span className="text-base font-bold">TOTAL</span>
                    <span className="font-bold text-3xl">${total.toLocaleString()}</span>
                </div>
            </div>

            <ActionButton label="Proceed to Checkout" variant="secondary" size="lg" className="w-full" onClick={() => router.push("/checkout")} />
        </div>
    );
}
