import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { featuredProducts } from "@/data/products";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";

const Products = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const canGoNext = startIndex + itemsPerPage < featuredProducts.length;
  const canGoPrev = startIndex > 0;

  const visibleProducts = featuredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goNext = () => {
    if (canGoNext) setStartIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (canGoPrev) setStartIndex((prev) => prev - 1);
  };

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

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={goPrev}
              disabled={!canGoPrev}
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                canGoPrev
                  ? "border-border hover:border-accent hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  : "border-border/50 text-muted-foreground cursor-not-allowed"
              )}
              aria-label="Previous products"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goNext}
              disabled={!canGoNext}
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                canGoNext
                  ? "border-border hover:border-accent hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  : "border-border/50 text-muted-foreground cursor-not-allowed"
              )}
              aria-label="Next products"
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

        {/* View All Button */}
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
