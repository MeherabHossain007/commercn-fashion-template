"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Product, getProductById } from "@/lib/products";

export interface CartItem { productId: string; size: string; quantity: number; }

interface CartContextType {
    items: CartItem[];
    addToCart: (productId: string, size: string, quantity?: number) => void;
    removeFromCart: (productId: string, size: string) => void;
    updateQuantity: (productId: string, size: string, quantity: number) => void;
    clearCart: () => void;
    getCartProduct: (productId: string) => Product | undefined;
    subtotal: number;
    totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const STORAGE_KEY = "commercn-cart";

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        let loadedItems: CartItem[] = [];
        try { 
            const s = localStorage.getItem(STORAGE_KEY); 
            if (s) loadedItems = JSON.parse(s); 
        } catch { }

        const timer = setTimeout(() => {
            if (loadedItems.length > 0) setItems(loadedItems);
            setHydrated(true);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => { if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items, hydrated]);

    const addToCart = (productId: string, size: string, quantity = 1) => {
        setItems(prev => {
            const e = prev.find(i => i.productId === productId && i.size === size);
            return e ? prev.map(i => i.productId === productId && i.size === size ? { ...i, quantity: i.quantity + quantity } : i) : [...prev, { productId, size, quantity }];
        });
    };

    const removeFromCart = (productId: string, size: string) => setItems(prev => prev.filter(i => !(i.productId === productId && i.size === size)));

    const updateQuantity = (productId: string, size: string, quantity: number) => {
        if (quantity <= 0) return removeFromCart(productId, size);
        setItems(prev => prev.map(i => i.productId === productId && i.size === size ? { ...i, quantity } : i));
    };

    const subtotal = items.reduce((s, i) => s + (getProductById(i.productId)?.priceNum || 0) * i.quantity, 0);
    const totalItems = items.reduce((s, i) => s + i.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart: () => setItems([]), getCartProduct: getProductById, subtotal, totalItems }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
}
