// src/pages/CheckoutPage.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

const CART_KEY = "cartItems";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

type CartItem = {
    id?: string | number;
    name: string;
    slug?: string;
    price?: number;
    quantity?: number;
    category?: string | { id?: any; name?: string; slug?: string } | null;
    imageUrl?: string;
};

const CheckoutPage = () => {
    const [checkoutForm, setCheckoutForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        notes: "",
    });

    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const { toast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        // load cart from localStorage on mount
        const raw = localStorage.getItem(CART_KEY);
        if (raw) {
            try {
                const parsed: CartItem[] = JSON.parse(raw);
                setCartItems(parsed);
            } catch (err) {
                console.error("Failed to parse cart:", err);
                setCartItems([]);
            }
        }
    }, []);

    const handleCheckoutChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setCheckoutForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const computeTotal = (items: CartItem[]) =>
        items.reduce((s, it) => s + (Number(it.price) || 0) * (Number(it.quantity) || 1), 0);

    const handleCheckoutSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!cartItems || cartItems.length === 0) {
            toast({ title: "Cart is empty", description: "Please add items before checkout." });
            return;
        }

        // Prepare payload: snapshot fields for history
        const itemsPayload = cartItems.map((it) => ({
            // convert id to number if your Product.id is Int in Prisma, otherwise set null
            id: it.id != null && !Number.isNaN(Number(it.id)) ? Number(it.id) : null,
            name: it.name,
            slug: it.slug ?? null,
            price: Number(it.price) || 0,
            quantity: Number(it.quantity) || 1,
            // category snapshot: prefer a plain name if available
            categoryName:
                typeof it.category === "string"
                    ? it.category
                    : it.category && typeof it.category === "object"
                        ? (it.category as any).name ?? (it.category as any).slug ?? String((it.category as any).id ?? "")
                        : null,
        }));

        const total = computeTotal(cartItems);

        const payload = {
            checkout: checkoutForm,
            items: itemsPayload,
            total,
        };

        try {
            const res = await fetch(`${API_BASE}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // If your create-order endpoint requires auth (it shouldn't normally),
                    // include Authorization header here: Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const err = await res.text().catch(() => "");
                console.error("Order create failed:", res.status, err);
                toast({ title: "Order failed", description: "Could not create order. Try again." });
                return;
            }

            const json = await res.json();
            // store order details / id for thank-you page if you like
            localStorage.setItem("orderDetails", JSON.stringify({ ...checkoutForm, orderId: json.order?.id ?? json.data?.id ?? null }));

            // clear cart
            localStorage.removeItem(CART_KEY);

            toast({ title: "Order Submitted", description: "Thank you! Redirecting..." });

            // reset form
            setCheckoutForm({ name: "", email: "", phone: "", company: "", notes: "" });

            // redirect to thank-you
            navigate("/thank-you");
        } catch (error: any) {
            console.error("Order submit error:", error);
            toast({ title: "Order failed", description: error?.message ?? "Something went wrong" });
        }
    };

    return (
        <Layout>
            <section className="py-16 lg:py-24 bg-background">
                <div className="container-section max-w-3xl mx-auto">
                    <div className="mb-6">
                        <Link
                            to="/cart"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Cart
                        </Link>
                    </div>

                    <h1 className="section-heading mb-2">Checkout Details</h1>
                    <p className="text-muted-foreground mb-8">
                        Share your contact details and we will get back to you with a quotation for the items below.
                    </p>

                    {/* Cart summary */}
                    <div className="mb-6 border border-border rounded-lg bg-card p-4">
                        <h3 className="text-sm font-medium mb-3">Cart Summary</h3>
                        {cartItems.length === 0 ? (
                            <div className="text-sm text-muted-foreground">No items in cart.</div>
                        ) : (
                            <ul className="space-y-3">
                                {cartItems.map((it, idx) => (
                                    <li key={idx} className="flex items-center justify-between">
                                        <div>
                                            <div className="font-medium">{it.name}</div>
                                            <div className="text-xs text-muted-foreground">
                                                Qty: {it.quantity ?? 1} • {it.category ? (typeof it.category === "string" ? it.category : (it.category as any).name ?? "") : ""}
                                            </div>
                                        </div>
                                        <div className="text-sm font-medium">
                                            {typeof it.price === "number" ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(it.price) : "Contact"}
                                        </div>
                                    </li>
                                ))}
                                <li className="pt-3 border-t flex justify-between text-sm font-medium">
                                    <div>Total</div>
                                    <div>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(computeTotal(cartItems))}</div>
                                </li>
                            </ul>
                        )}
                    </div>

                    <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Full Name *</label>
                            <input id="name" name="name" required value={checkoutForm.name} onChange={handleCheckoutChange} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm" placeholder="John Doe" />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email *</label>
                                <input id="email" name="email" type="email" required value={checkoutForm.email} onChange={handleCheckoutChange} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm" placeholder="you@example.com" />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">Phone *</label>
                                <input id="phone" name="phone" required value={checkoutForm.phone} onChange={handleCheckoutChange} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm" placeholder="+91 98765 43210" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="company" className="block text-sm font-medium text-foreground mb-1">Company / Organization</label>
                            <input id="company" name="company" value={checkoutForm.company} onChange={handleCheckoutChange} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm" placeholder="Company name (optional)" />
                        </div>

                        <div>
                            <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-1">Additional Details</label>
                            <textarea id="notes" name="notes" rows={4} value={checkoutForm.notes} onChange={handleCheckoutChange} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm resize-none" placeholder="Share any specific requirements, quantities, or questions..." />
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Link to="/cart" className="px-4 py-2 text-sm rounded-lg border border-border text-muted-foreground hover:bg-secondary transition-colors">Cancel</Link>
                            <button type="submit" className="btn-primary px-6 py-2 text-sm">Submit Details</button>
                        </div>
                    </form>
                </div>
            </section>
        </Layout>
    );
};

export default CheckoutPage;
