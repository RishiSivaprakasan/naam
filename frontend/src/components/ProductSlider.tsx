import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";
import { useCart } from "@/hooks/useCart";
import { fetchFeaturedTopProducts } from "@/lib/api";
import type { Product } from "@/data/products";

const ProductSlider: React.FC = () => {
    const { addToCart } = useCart();

    const [products, setProducts] = useState<Product[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [itemsPerView, setItemsPerView] = useState<number>(() => {
        if (typeof window === "undefined") return 3;
        const w = window.innerWidth;
        if (w <= 640) return 1;
        if (w <= 1024) return 2;
        return 3;
    });

    const containerRef = useRef<HTMLDivElement | null>(null);
    const touchStartX = useRef<number | null>(null);
    const touchDeltaX = useRef<number>(0);

    useEffect(() => {
        function handleResize() {
            const w = window.innerWidth;
            const next = w <= 640 ? 1 : w <= 1024 ? 2 : 3;
            setItemsPerView((prev) => {
                if (prev === next) return prev;
                return next;
            });
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const maxIndex = Math.max(0, products.length - itemsPerView);
        if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
    }, [itemsPerView, products.length]);

    const slideWidthPercent = 90 / itemsPerView;

    const next = () => {
        setCurrentIndex((prev) => {
            const maxIndex = Math.max(0, products.length - itemsPerView);
            return prev >= maxIndex ? 0 : prev + 1;
        });
    };

    const prev = () => {
        setCurrentIndex((prev) => {
            const maxIndex = Math.max(0, products.length - itemsPerView);
            return prev === 0 ? maxIndex : prev - 1;
        });
    };

    useEffect(() => {
        if (products.length <= itemsPerView) return undefined;
        const interval = setInterval(next, 3000);
        return () => clearInterval(interval);
    }, [products.length, itemsPerView]);

    useEffect(() => {
        let mounted = true;
        const controller = new AbortController();

        async function load() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetchFeaturedTopProducts({ limit: 12, signal: controller.signal });
                if (!mounted) return;
                const items: Product[] = Array.isArray(res?.items) ? res.items : [];
                setProducts(items);
                setCurrentIndex(0);
            } catch (err: any) {
                if (err?.name === "AbortError") return;
                console.error("fetchTopOrderedProducts (ProductSlider) error:", err);
                setError(err?.message ?? "Failed to load products");
                setProducts([]);
            } finally {
                if (mounted) setLoading(false);
            }
        }

        load();

        return () => {
            mounted = false;
            controller.abort();
        };
    }, []);

    if (loading) {
        return (
            <section className="py-12 sm:py-20 bg-secondary/30 relative">
                <div className="container-section">
                    <h2 className="section-heading mb-6 sm:mb-8 text-center">
                        Our <span className="gradient-text">Best</span> Seller
                    </h2>
                    <div className="text-center">Loading products…</div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="py-12 sm:py-20 bg-secondary/30 relative">
                <div className="container-section">
                    <h2 className="section-heading mb-6 sm:mb-8 text-center">
                        Our <span className="gradient-text">Best</span> Seller
                    </h2>
                    <div className="text-center text-red-500">Error: {error}</div>
                </div>
            </section>
        );
    }

    if (products.length === 0) {
        return (
            <section className="py-12 sm:py-20 bg-secondary/30 relative">
                <div className="container-section">
                    <h2 className="section-heading mb-6 sm:mb-8 text-center">
                        Top <span className="gradient-text">Ordered</span> Products
                    </h2>
                    <div className="text-center">No products available.</div>
                </div>
            </section>
        );
    }

    const maxIndex = Math.max(0, products.length - itemsPerView);
    const indicatorsCount = Math.max(1, maxIndex + 1);

    function onTouchStart(e: React.TouchEvent) {
        touchStartX.current = e.touches[0].clientX;
        touchDeltaX.current = 0;
    }

    function onTouchMove(e: React.TouchEvent) {
        if (touchStartX.current === null) return;
        const x = e.touches[0].clientX;
        touchDeltaX.current = x - touchStartX.current;
    }

    function onTouchEnd() {
        const delta = touchDeltaX.current;
        const threshold = 50;
        touchStartX.current = null;
        touchDeltaX.current = 0;
        if (delta > threshold) {
            prev();
        } else if (delta < -threshold) {
            next();
        }
    }

    return (
        <section className="py-12 sm:py-20 bg-secondary/30 relative">
            <div className="container-section">
                <h2 className="section-heading mb-6 sm:mb-8 text-center">
                    Our <span className="gradient-text">Best</span> Seller
                </h2>

                <div className="relative flex items-center">
                    <button
                        onClick={prev}
                        className="flex absolute left-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 items-center justify-center transition-all bg-background shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
                        aria-label="Previous"
                    >
                        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>

                    <div
                        ref={containerRef}
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onTouchEnd}
                        className="overflow-hidden w-full px-4 sm:px-8 md:px-12"
                    >
                        <div
                            className="flex gap-4 sm:gap-6 transition-transform duration-700 ease-in-out"
                            style={{
                                transform: `translateX(-${currentIndex * slideWidthPercent}%)`,
                                width: `${(products.length * 100) / itemsPerView}%`,
                            }}
                        >
                            {products.map((product) => (
                                <div key={product.id} style={{ minWidth: `${slideWidthPercent}%` }}>
                                    <ProductCard
                                        product={product}
                                        onAddToCart={() => {
                                            if (typeof addToCart === "function") addToCart(product);
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={next}
                        className="flex absolute right-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 items-center justify-center transition-all bg-background shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
                        aria-label="Next"
                    >
                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                </div>

                <div className="flex justify-center gap-2 mt-4 sm:mt-6">
                    {Array.from({ length: indicatorsCount }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={cn(
                                "h-3 rounded-full transition-all",
                                i === currentIndex ? "bg-accent w-6" : "bg-muted-foreground/40 w-3"
                            )}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSlider;
