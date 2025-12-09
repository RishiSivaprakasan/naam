import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";

const ProductSlider = () => {
    const products = featuredProducts.slice(0, 9);
    const itemsPerView = 3; // show 3 at a time
    const { addToCart } = useCart();

    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) =>
            prev === products.length - itemsPerView ? 0 : prev + 1
        );
    };

    const prev = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? products.length - itemsPerView : prev - 1
        );
    };

    // Auto slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(next, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 bg-secondary/30 relative">
            <div className="container-section">
                <h2 className="section-heading mb-8 text-center">
                    Featured <span className="gradient-text">Products</span>
                </h2>

                <div className="relative flex items-center">
                    {/* Prev */}
                    <button
                        onClick={prev}
                        className="absolute left-0 z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all bg-background shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Track */}
                    <div className="overflow-hidden w-full px-16">
                        <div
                            className="flex gap-6 transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
                        >
                            {products.map((product) => (
                                <div key={product.id} className="min-w-[33%]">
                                    <ProductCard
                                        product={product}
                                        onAddToCart={() => addToCart(product)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next */}
                    <button
                        onClick={next}
                        className="absolute right-0 z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all bg-background shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                    {Array.from({ length: products.length - itemsPerView + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={cn(
                                "h-3 rounded-full transition-all",
                                i === currentIndex ? "bg-accent w-6" : "bg-muted-foreground/40 w-3"
                            )}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSlider;
