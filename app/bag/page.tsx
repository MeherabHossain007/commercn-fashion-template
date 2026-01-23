"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { CartItem } from "@/components/bag/cart-item";
import { OrderSummary } from "@/components/bag/order-summary";

export default function BagPage() {
    const { items, subtotal, totalItems, updateQuantity, removeFromCart, getCartProduct } = useCart();

    const cartItems = items.map(i => {
        const p = getCartProduct(i.productId);
        return { productId: i.productId, name: p?.title || "", size: i.size, price: p?.priceNum || 0, originalPrice: p?.originalPrice, quantity: i.quantity, image: p?.image || "" };
    });

    return (
        <main className="w-full max-w-[1384px] mx-auto px-4 md:px-0 pt-24 md:pt-28 pb-16">
            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 bg-accent rounded-4xl">
                <div className="absolute top-0 left-0 size-20 md:size-28 bg-secondary rounded-br-3xl md:rounded-br-4xl rounded-tl-4xl flex items-center justify-center z-10">
                    <ShoppingBag className="size-8 md:size-10 text-white" strokeWidth={1.5} />
                </div>

                <div className="col-span-3 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="pl-28 flex flex-col gap-3">
                            <h1 className="font-bold text-2xl">Shopping Bag</h1>
                            <p className="text-xs font-bold flex items-center gap-2">
                                <span className="size-2 bg-green-500 rounded-full" />
                                {totalItems} PIECES SELECTED
                            </p>
                        </div>
                        <div className="text-right hidden md:block">
                            <p className="text-xs text-text-secondary uppercase">Subtotal</p>
                            <p className="font-bold text-2xl">${subtotal.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="mt-13">
                        <div className="bg-white rounded-3xl p-4">
                            {cartItems.length > 0 ? cartItems.map(item => (
                                <CartItem key={`${item.productId}-${item.size}`} item={item} onUpdate={qty => updateQuantity(item.productId, item.size, qty)} onRemove={() => removeFromCart(item.productId, item.size)} />
                            )) : (
                                <div className="py-16 text-center">
                                    <ShoppingBag className="size-12 text-text-accent mx-auto mb-4" />
                                    <p className="text-text-secondary mb-4">Your bag is empty</p>
                                    <Link href="/shop" className="inline-block px-6 py-3 bg-secondary text-white font-bold text-sm rounded-xl">Continue Shopping</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-span-2 p-6">
                    <OrderSummary subtotal={subtotal} discount={49} />
                </div>
            </div>
        </main>
    );
}
