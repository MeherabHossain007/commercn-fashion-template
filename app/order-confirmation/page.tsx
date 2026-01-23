"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Calendar, MapPin } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";

const mockOrder = {
    number: "MRK-2025-100542",
    date: "January 15, 2025",
    delivery: "5 - 7 Oct 2025",
    customer: { name: "Sarah Johnson", email: "sarah.johnson@email.com", phone: "+880XXXXXXXXX" },
    address: { name: "Sarah Johnson", street: "123 Main Street, Apt 4B", city: "New York, NY 10001", country: "United States" },
    items: [
        { name: "Classic White T-Shirt", size: "M", qty: 2, price: 49.98, image: "/assets/tee.png" },
        { name: "Premium Denim Jeans", size: "32/32", qty: 1, price: 49.98, image: "/assets/pant.png" },
        { name: "Urban Runner Sneakers", size: "9", qty: 1, price: 49.98, image: "/assets/sneaker.png" },
    ],
    subtotal: 269.96,
    shipping: 9.99,
    discount: 15.00,
    tax: 22.40,
    total: 287.35,
};

export default function OrderConfirmationPage() {
    return (
        <main className="w-full max-w-[1384px] mx-auto px-4 md:px-0 pt-24 md:pt-28 pb-16">
            <div className="space-y-6 bg-accent rounded-4xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Success Banner */}
                    <div className="bg-secondary rounded-[26px_0_26px_0] p-8 text-center text-white">
                        <div className="size-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check className="size-8 text-white" strokeWidth={3} />
                        </div>
                        <h1 className="font-bold text-2xl md:text-3xl mb-2">Order Placed Successfully!</h1>
                        <p className="text-neutral-300 mb-6">Thank you for your order. We&apos;ll send you a confirmation email shortly.</p>
                        <div className="flex justify-center gap-8">
                            <div>
                                <p className="text-xs text-neutral-400 uppercase">Order Number:</p>
                                <p className="font-bold">{mockOrder.number}</p>
                            </div>
                            <div>
                                <p className="text-xs text-neutral-400 uppercase">Estimated Delivery:</p>
                                <p className="font-bold">{mockOrder.delivery}</p>
                            </div>
                        </div>
                    </div>
                    {/* Order Details & Shipping */}
                    <div className="rounded-3xl p-[24px_24px_0_24px]">
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-bold uppercase text-sm tracking-wider flex items-center gap-2 mb-4">
                                    <Calendar className="size-4" /> Order Details
                                </h4>
                                <div className="space-y-2 text-sm">
                                    <p><span className="text-text-secondary">Order Date:</span><br /><span className="font-medium">{mockOrder.date}</span></p>
                                    <p><span className="text-text-secondary">Customer:</span><br /><span className="font-medium">{mockOrder.customer.name}</span></p>
                                    <p><span className="text-text-secondary">{mockOrder.customer.email}</span></p>
                                    <p><span className="text-text-secondary">{mockOrder.customer.phone}</span></p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold uppercase text-sm tracking-wider flex items-center gap-2 mb-4">
                                    <MapPin className="size-4" /> Shipping Address
                                </h4>
                                <div className="space-y-1 text-sm">
                                    <p className="font-medium">{mockOrder.address.name}</p>
                                    <p className="text-text-secondary">{mockOrder.address.street}</p>
                                    <p className="text-text-secondary">{mockOrder.address.city}</p>
                                    <p className="text-text-secondary">{mockOrder.address.country}</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4 mt-8">
                            <Link href="/shop" className="flex-1">
                                <ActionButton label="Continue Shopping" variant="primary" size="lg" className="w-full" />
                            </Link>
                            <ActionButton label="Track Order" variant="secondary" size="lg" className="flex-1" />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                    <div className="bg-white rounded-3xl p-6 border border-border">
                        <h3 className="font-bold uppercase text-sm tracking-wider mb-6">Order Summary</h3>
                        <div className="grid grid-cols-[2fr_1fr_1fr] gap-4 text-sm font-medium text-text-secondary mb-4">
                            <span>Product</span>
                            <span className="text-center">Quantity</span>
                            <span className="text-right">Total</span>
                        </div>
                        {mockOrder.items.map((item, i) => (
                            <div key={i} className="grid grid-cols-[2fr_1fr_1fr] gap-4 py-4 border-t border-border items-center">
                                <div className="flex items-center gap-3">
                                    <div className="size-14 bg-accent-foreground rounded-md overflow-hidden relative shrink-0">
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-xs text-text-secondary">Size: {item.size}</p>
                                    </div>
                                </div>
                                <span className="text-center font-medium">{item.qty}</span>
                                <span className="text-right font-bold">${item.price.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    {/* Payment Summary */}
                    <div className="bg-white rounded-3xl p-6 border border-border">
                        <h3 className="font-bold uppercase text-sm tracking-wider mb-6">Payment Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between"><span>Subtotal:</span><span className="font-medium">${mockOrder.subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span>Shipping:</span><span className="font-medium">${mockOrder.shipping.toFixed(2)}</span></div>
                            <div className="flex justify-between text-green-500"><span>Discount:</span><span className="font-medium">$-{mockOrder.discount.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span>Tax:</span><span className="font-medium">${mockOrder.tax.toFixed(2)}</span></div>
                            <div className="flex justify-between pt-4 border-t border-border">
                                <span className="font-bold">Grand Total:</span>
                                <span className="font-bold text-2xl">${mockOrder.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
