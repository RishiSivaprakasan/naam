// hooks/useCart.ts
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useNavigate } from "react-router-dom";
import type { Product } from "@/data/products";

const CART_KEY = "cartItems";

export interface CartItem extends Product {
    quantity: number;
}

let memoryItems: CartItem[] = (() => {
    try {
        const stored = localStorage.getItem(CART_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
})();

export const cartListeners: Array<(items: CartItem[]) => void> = [];

function setMemoryItems(next: CartItem[] | ((prev: CartItem[]) => CartItem[])) {
    const nextItems = typeof next === "function" ? (next as (p: CartItem[]) => CartItem[])(memoryItems) : next;
    memoryItems = nextItems;
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(memoryItems));
    } catch {
        // ignore localStorage errors
    }
    cartListeners.forEach((l) => l(memoryItems));
}

export { setMemoryItems as updateCartItems };
export const getCartItems = () => memoryItems;

export const useCart = () => {
    const { toast } = useToast();
    const navigate = useNavigate();

    const [items, setItems] = useState<CartItem[]>(memoryItems);

    useEffect(() => {
        cartListeners.push(setItems);
        return () => {
            const idx = cartListeners.indexOf(setItems);
            if (idx > -1) cartListeners.splice(idx, 1);
        };
    }, []);

    const getItemQuantity = useCallback((id: string | number) => {
        return memoryItems.find((i) => String(i.id) === String(id))?.quantity ?? 0;
    }, []);

    const addToCart = useCallback((product: Product, quantity = 1) => {
        setMemoryItems((prev) => {
            const idx = prev.findIndex((i) => String(i.id) === String(product.id));
            if (idx > -1) {
                return prev.map((item, i) => (i === idx ? { ...item, quantity: item.quantity + quantity } : item));
            }
            return [...prev, { ...product, quantity }];
        });

        toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
            action: (
                <ToastAction altText="Go to cart" onClick={() => navigate("/cart")}>
                    Go to Cart
                </ToastAction>
            ),
        });
    }, [toast, navigate]);

    const increment = useCallback((id: string | number, by = 1) => {
        setMemoryItems((prev) => prev.map((item) => (String(item.id) === String(id) ? { ...item, quantity: item.quantity + by } : item)));
    }, []);

    const decrement = useCallback((id: string | number, by = 1) => {
        setMemoryItems((prev) =>
            prev
                .map((item) => (String(item.id) === String(id) ? { ...item, quantity: Math.max(item.quantity - by, 0) } : item))
                .filter((item) => item.quantity > 0)
        );
    }, []);

    const removeItem = useCallback((id: string | number) => {
        setMemoryItems((prev) => prev.filter((item) => String(item.id) !== String(id)));
    }, []);

    const clearCart = useCallback(() => {
        setMemoryItems([]);
    }, []);

    // compute from items (reactive)
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
        items,
        addToCart,
        increment,
        decrement,
        removeItem,
        clearCart,
        getItemQuantity,
        totalCount,
    };
};
