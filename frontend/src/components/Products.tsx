import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { fetchFeaturedTopProducts } from "@/lib/api"
import type { Product } from "@/data/products";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);

  const itemsPerPage = 3;
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();

    fetchFeaturedTopProducts({
      limit: 10,
      signal: controller.signal,
    })
      .then((res) => {
        // supports both { items: [] } and [] response shapes
        setProducts(res.items ?? res);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Failed to load featured products", err);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  const canGoNext = startIndex + itemsPerPage < products.length;
  const canGoPrev = startIndex > 0;

  const visibleProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goNext = () => {
    if (canGoNext) setStartIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (canGoPrev) setStartIndex((prev) => prev - 1);
  };

  if (loading) {
    return (
      <section className="py-20 text-center text-muted-foreground">
        Loading featured products...
      </section>
    );
  }

  if (!products.length) {
    return null;
  }

  return (
    <section id="products" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container-section">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                Featured Products
              </span>
            </div>
            <h2 className="section-heading">
              Pick Our <span className="gradient-text">Best Sellers</span>
            </h2>
            <p className="section-subheading">
              Discover our most popular industrial safety and hygiene products
              trusted by thousands of businesses across India.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={goPrev}
              disabled={!canGoPrev}
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                canGoPrev
                  ? "border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  : "border-border/50 text-muted-foreground cursor-not-allowed"
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={goNext}
              disabled={!canGoNext}
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                canGoNext
                  ? "border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  : "border-border/50 text-muted-foreground cursor-not-allowed"
              )}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard
                product={product}
                onAddToCart={() => addToCart(product)}
              />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <button
            className="btn-secondary"
            onClick={() => navigate("/products")}
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
