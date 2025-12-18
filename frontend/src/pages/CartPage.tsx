// src/pages/CartPage.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import type { Product } from "@/data/products";
import { Trash2, ArrowLeft, Plus, Minus } from "lucide-react";
import { updateCartItems, getCartItems, cartListeners } from "@/hooks/useCart";

const CART_KEY = "cartItems";
const PLACEHOLDER = "/placeholder.png";

interface CartItem extends Product {
    quantity: number;
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
});

const resolveImageSrc = (item: CartItem) => {
    const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
    const imageUrl = (item as any).imageUrl ?? (item as any).image;

    if (typeof imageUrl === "string" && imageUrl.trim() !== "") {
        const s = imageUrl.trim();
        if (/^https?:\/\//i.test(s) || s.startsWith("/")) return s;
        return `${apiBase}/uploads/${s}`;
    }

    if (typeof item.id !== "undefined" && item.id !== null) {
        return `${apiBase}/api/products/${encodeURIComponent(String(item.id))}/image`;
    }

    return PLACEHOLDER;
};

const resolveCategoryLabel = (item: CartItem) => {
    const c = (item as any).category;
    if (!c) return "";
    if (typeof c === "string") return c;
    if (typeof c === "object") return String(c.name ?? c.slug ?? c.id ?? "");
    return String(c);
};

const resolveDescription = (item: CartItem) => {
    const d = (item as any).description;
    if (!d) return "";
    if (typeof d === "string") return d;
    if (typeof d === "object") return String(d.text ?? d.body ?? "");
    return String(d);
};

const CartPage = () => {
    const [items, setItems] = useState<CartItem[]>(getCartItems());
    const navigate = useNavigate();

    useEffect(() => {
        cartListeners.push(setItems);
        return () => {
            const idx = cartListeners.indexOf(setItems);
            if (idx > -1) cartListeners.splice(idx, 1);
        };
    }, []);

    const updateStorage = (updated: CartItem[]) => {
        setItems(updated);
        updateCartItems(updated);
    };

    const handleIncrease = (id: string) => {
        const updated = items.map((item) =>
            String(item.id) === String(id) ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
        updateStorage(updated);
    };

    const handleDecrease = (id: string) => {
        const updated = items
            .map((item) =>
                String(item.id) === String(id)
                    ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
                    : item
            )
            .filter((item) => item.quantity > 0);
        updateStorage(updated);
    };

    const handleRemove = (id: string) => {
        const updated = items.filter((item) => String(item.id) !== String(id));
        updateStorage(updated);
    };

    const handleClear = () => {
        updateStorage([]);
    };

    const totalItems = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

    return (
        <Layout>
            <section className="py-20 lg:py-32 bg-background min-h-[60vh]">
                <div className="container-section">
                    <div className="flex items-center justify-between gap-4 mb-6">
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
                                    type="button"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Clear Cart
                                </button>
                            )}
                        </div>
                    </div>

                    {items.length === 0 ? (
                        <div className="border border-border rounded-2xl bg-card p-8 text-center space-y-4">
                            <p className="text-lg font-display font-semibold text-foreground">Your cart is empty</p>
                            <p className="text-muted-foreground">
                                Browse our products and add items to your cart to see them here.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <Link to="/products" className="btn-primary inline-flex items-center justify-center">
                                    <ArrowLeft className="h-5 w-5 mr-2" />
                                    Back to Products
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4 mb-6">
                                {items.map((item) => {
                                    const src = resolveImageSrc(item);
                                    const priceDisplay =
                                        typeof item.price === "number" ? currencyFormatter.format(item.price) : "Contact for Price";
                                    const categoryLabel = resolveCategoryLabel(item);
                                    const description = resolveDescription(item);

                                    return (
                                        <div
                                            key={String(item.id)}
                                            className="flex flex-col sm:flex-row gap-3 border border-border rounded-2xl bg-card p-4 sm:p-5"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="w-28 h-20 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                                                    <img
                                                        src={item.imageUrl}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            const el = e.currentTarget as HTMLImageElement;
                                                            if (!el.src.includes("placeholder")) el.src = PLACEHOLDER;
                                                        }}
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs uppercase tracking-wide text-accent font-semibold">{categoryLabel}</p>
                                                    <h2 className="font-display font-semibold text-foreground truncate">{item.name}</h2>
                                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{description}</p>

                                                    <div className="mt-3 flex items-center justify-between gap-3">
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={() => handleDecrease(String(item.id))}
                                                                className="h-9 w-9 flex items-center justify-center rounded-md border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                                                                aria-label={`Decrease quantity of ${item.name}`}
                                                                type="button"
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </button>
                                                            <span className="text-sm font-medium min-w-[2rem] text-center" aria-live="polite">
                                                                {item.quantity || 1}
                                                            </span>
                                                            <button
                                                                onClick={() => handleIncrease(String(item.id))}
                                                                className="h-9 w-9 flex items-center justify-center rounded-md border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                                                                aria-label={`Increase quantity of ${item.name}`}
                                                                type="button"
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </button>
                                                        </div>

                                                        <div className="flex items-center gap-3">
                                                            <div className="text-right">
                                                                <p className="text-xs text-muted-foreground mb-1">Price</p>
                                                                <p className="text-sm font-medium text-accent">{priceDisplay}</p>
                                                            </div>
                                                            <button
                                                                onClick={() => handleRemove(String(item.id))}
                                                                className="h-9 w-9 flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                                                                aria-label={`Remove ${item.name} from cart`}
                                                                type="button"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Cart Summary (Proceed to Checkout placed here for all screen sizes) */}
                            <div className="border border-border rounded-2xl bg-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                                <div className="text-sm text-muted-foreground text-center sm:text-left">
                                    <span className="font-medium text-foreground">Total Items: {totalItems}</span>
                                    <span className="ml-2">(Prices will be shared in your quotation.)</span>
                                </div>

                                <button
                                    className="btn-primary w-full sm:w-auto"
                                    onClick={() => navigate("/checkout")}
                                    type="button"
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
