import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import type { Product } from "@/data/products";
import { Trash2, ArrowLeft, Plus, Minus } from "lucide-react";

const CART_KEY = "cartItems";

interface CartItem extends Product {
    quantity: number;
}

const CartPage = () => {
    const [items, setItems] = useState<CartItem[]>([]);
    const navigate = useNavigate();

    // Load cart from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(CART_KEY);
            if (stored) {
                setItems(JSON.parse(stored));
            }
        } catch (error) {
            console.error("Error reading cart from localStorage", error);
        }
    }, []);

    const updateStorage = (updated: CartItem[]) => {
        setItems(updated);
        localStorage.setItem(CART_KEY, JSON.stringify(updated));
    };

    const handleIncrease = (id: string) => {
        const updated = items.map((item) =>
            item.id === id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
        );
        updateStorage(updated);
    };

    const handleDecrease = (id: string) => {
        const updated = items
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
                    : item
            )
            .filter((item) => item.quantity > 0);
        updateStorage(updated);
    };

    const handleRemove = (id: string) => {
        const updated = items.filter((item) => item.id !== id);
        updateStorage(updated);
    };

    const handleClear = () => {
        updateStorage([]);
    };

    const totalItems = items.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
    );

    return (
        <Layout>
            <section className="py-20 lg:py-32 bg-background">
                <div className="container-section">
                    {/* Header */}
                    <div className="flex items-center justify-between gap-4 mb-8">
                        <div>
                            <p className="text-sm text-muted-foreground mb-2">Your Cart</p>
                            <h1 className="section-heading mb-0">Cart Summary</h1>
                        </div>

                        <div className="hidden sm:flex items-center gap-3">
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Continue Shopping
                            </Link>
                            {items.length > 0 && (
                                <button
                                    onClick={handleClear}
                                    className="inline-flex items-center gap-2 text-sm text-destructive hover:opacity-80 transition"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Clear Cart
                                </button>
                            )}
                        </div>
                    </div>

                    {items.length === 0 ? (
                        <div className="border border-border rounded-2xl bg-card p-10 text-center space-y-4">
                            <p className="text-lg font-display font-semibold text-foreground">
                                Your cart is empty
                            </p>
                            <p className="text-muted-foreground">
                                Browse our products and add items to your cart to see them here.
                            </p>
                            <Link
                                to="/products"
                                className="btn-primary inline-flex items-center justify-center"
                            >
                                <ArrowLeft className="h-5 w-5 mr-2" />
                                Back to Products
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Cart items list */}
                            <div className="space-y-4 mb-8">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col sm:flex-row gap-4 border border-border rounded-2xl bg-card p-4 sm:p-5"
                                    >
                                        <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 flex flex-col gap-3">
                                            <div className="flex justify-between gap-4">
                                                <div className="space-y-1">
                                                    <p className="text-xs uppercase tracking-wide text-accent font-semibold">
                                                        {item.category}
                                                    </p>
                                                    <h2 className="font-display font-semibold text-foreground">
                                                        {item.name}
                                                    </h2>
                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleRemove(item.id)}
                                                    className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors flex-shrink-0"
                                                    aria-label="Remove item"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between gap-4 mt-auto">
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => handleDecrease(item.id)}
                                                        className="h-8 w-8 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </button>
                                                    <span className="text-sm font-medium min-w-[2rem] text-center">
                                                        {item.quantity || 1}
                                                    </span>
                                                    <button
                                                        onClick={() => handleIncrease(item.id)}
                                                        className="h-8 w-8 flex items-center justify-center rounded-full border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-xs text-muted-foreground mb-1">
                                                        Price
                                                    </p>
                                                    <p className="text-sm font-medium text-accent">
                                                        Contact for Price
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom bar with checkout button */}
                            <div className="border border-border rounded-2xl bg-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="text-sm text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                        Total Items: {totalItems}
                                    </span>
                                    <span className="ml-2">
                                        (Prices will be shared in your quotation.)
                                    </span>
                                </div>
                                <button
                                    className="btn-primary w-full sm:w-auto"
                                    onClick={() => navigate("/checkout")}
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </section>
        </Layout>
    );
};

export default CartPage;
