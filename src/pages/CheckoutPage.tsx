import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

const CART_KEY = "cartItems";

const CheckoutPage = () => {
    const [checkoutForm, setCheckoutForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        notes: "",
    });

    const { toast } = useToast();
    const navigate = useNavigate();

    const handleCheckoutChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setCheckoutForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleCheckoutSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // You can send this to backend / email later
        console.log("Checkout details:", checkoutForm);

        // store order details (optional)
        localStorage.setItem("orderDetails", JSON.stringify(checkoutForm));

        // clear cart
        localStorage.removeItem(CART_KEY);

        // toast
        toast({
            title: "Order Submitted",
            description: "Thank you! Redirecting...",
        });

        // reset form
        setCheckoutForm({
            name: "",
            email: "",
            phone: "",
            company: "",
            notes: "",
        });

        // go to thank-you
        setTimeout(() => {
            navigate("/thank-you");
        }, 1000);
    };

    return (
        <Layout>
            <section className="py-16 lg:py-24 bg-background">
                <div className="container-section max-w-2xl mx-auto">
                    {/* Back link */}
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
                        Share your contact information and our team will get back to you
                        with a detailed quotation based on the items in your cart.
                    </p>

                    <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-foreground mb-1"
                            >
                                Full Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                required
                                value={checkoutForm.name}
                                onChange={handleCheckoutChange}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-foreground mb-1"
                                >
                                    Email *
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={checkoutForm.email}
                                    onChange={handleCheckoutChange}
                                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="block text-sm font-medium text-foreground mb-1"
                                >
                                    Phone *
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    required
                                    value={checkoutForm.phone}
                                    onChange={handleCheckoutChange}
                                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="company"
                                className="block text-sm font-medium text-foreground mb-1"
                            >
                                Company / Organization
                            </label>
                            <input
                                id="company"
                                name="company"
                                value={checkoutForm.company}
                                onChange={handleCheckoutChange}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                                placeholder="Company name (optional)"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="notes"
                                className="block text-sm font-medium text-foreground mb-1"
                            >
                                Additional Details
                            </label>
                            <textarea
                                id="notes"
                                name="notes"
                                rows={4}
                                value={checkoutForm.notes}
                                onChange={handleCheckoutChange}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                                placeholder="Share any specific requirements, quantities, or questions..."
                            />
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Link
                                to="/cart"
                                className="px-4 py-2 text-sm rounded-lg border border-border text-muted-foreground hover:bg-secondary transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary px-6 py-2 text-sm"
                            >
                                Submit Details
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </Layout>
    );
};

export default CheckoutPage;
