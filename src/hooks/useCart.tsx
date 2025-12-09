import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useNavigate } from "react-router-dom";
import type { Product } from "@/data/products";

const CART_KEY = "cartItems";

export interface CartItem extends Product {
    quantity: number;
}

export const useCart = () => {
    const { toast } = useToast();
    const navigate = useNavigate();

    const [items, setItems] = useState<CartItem[]>(() => {
        try {
            const stored = localStorage.getItem(CART_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Keep localStorage in sync
    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
    }, [items]);

    const getItemQuantity = (id: string) =>
        items.find((i) => i.id === id)?.quantity ?? 0;

    const addToCart = (product: Product) => {
        setItems((prev) => {
            const idx = prev.findIndex((i) => i.id === product.id);
            let next: CartItem[];

            if (idx > -1) {
                // already in cart → just increase
                next = prev.map((item, i) =>
                    i === idx ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                // first time add
                next = [...prev, { ...product, quantity: 1 }];
            }

            // show toast only on add (or every time if you prefer)
            toast({
                title: "Added to cart",
                description: `${product.name} has been added to your cart.`,
                action: (
                    <ToastAction
                        altText="Go to cart"
                        onClick={() => navigate("/cart")}
                    >
                        Go to Cart
                    </ToastAction>
                ),
            });

            return next;
        });
    };

    const increment = (id: string) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decrement = (id: string) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
        items,
        addToCart,
        increment,
        decrement,
        getItemQuantity,
        totalCount,
    };
};
