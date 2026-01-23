"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartItemProps {
    item: { productId: string; name: string; size: string; price: number; originalPrice?: number; quantity: number; image: string };
    onUpdate: (qty: number) => void;
    onRemove: () => void;
}

export function CartItem({ item, onUpdate, onRemove }: CartItemProps) {
    const { name, size, price, originalPrice, quantity, image } = item;
    const btnClass = "text-xl font-bold rounded-lg hover:bg-accent hover:text-text-primary active:scale-95 transition-transform";

    return (
        <div className="flex gap-4">
            <div className="size-36 shrink-0 bg-accent rounded-xl overflow-hidden relative">
                <Image src={image} alt={name} fill className="object-cover" />
            </div>
            <div className="flex-1 h-36 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-1">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold text-xl leading-tight">{name}</h3>
                        <p className="text-sm text-text-secondary">Size: {size}</p>
                    </div>
                    <Button variant="ghost" size="icon-sm" onClick={onRemove} className="text-destructive hover:text-red-600 hover:bg-red-50 active:scale-95" aria-label="Remove">
                        <Trash2 className="size-5" />
                    </Button>
                </div>
                <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2 font-bold">
                        <Button variant="ghost" size="icon-sm" onClick={() => onUpdate(quantity - 1)} disabled={quantity <= 1} className={btnClass}>-</Button>
                        <span className="w-6 text-center">{quantity}</span>
                        <Button variant="ghost" size="icon-sm" onClick={() => onUpdate(quantity + 1)} className={btnClass}>+</Button>
                    </div>
                    <div className="text-right">
                        {originalPrice && <p className="text-sm text-text-secondary line-through">${originalPrice}</p>}
                        <p className="font-bold text-xl">${price * quantity}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
