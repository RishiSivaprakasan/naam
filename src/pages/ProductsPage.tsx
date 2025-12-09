import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { allProducts, categories, type Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";

import ProductsHero from "@/components/products/ProductsHero";
import ProductsToolbar from "@/components/products/ProductsToolbar";
import ProductsList from "@/components/products/ProductsList";
import CategoryQuickFilters from "@/components/products/CategoryQuickFilters";

export type ViewMode = "grid" | "list";

const INITIAL_VISIBLE = 12;

const ProductsPage = () => {
  const { addToCart } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("name");
  const [viewMode] = useState<ViewMode>("grid");

  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    return searchParams.get("category") || "all";
  });

  // how many products are currently shown
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);

  // Sync URL -> state when query changes
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category") || "all";
    setSelectedCategory(categoryFromUrl);
  }, [searchParams]);

  // Whenever filters/search change, reset visible count
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [searchQuery, selectedCategory]);

  // Filter + sort products (full list, before slicing)
  const filteredProducts = useMemo(() => {
    let result: Product[] = [...allProducts];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "all") {
      // ⬇️ IMPORTANT: selectedCategory is the *name* ("Fire Safety", "Automation", etc.)
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "category":
        result.sort((a, b) => a.category.localeCompare(b.category));
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  // Only show a slice based on visibleCount
  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setSearchParams(value === "all" ? {} : { category: value });
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + INITIAL_VISIBLE, filteredProducts.length)
    );
  };

  return (
    <Layout>
      {/* Hero / top banner */}
      <ProductsHero />

      <section className="py-12 lg:py-20 bg-background">
        <div className="container-section">
          {/* Heading above search bar */}
          <h2 className="section-heading text-center mb-6">
            Browse by <span className="gradient-text">Category</span>
          </h2>

          {/* Search input only */}
          <ProductsToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Quick category buttons (including “All”) */}
          <CategoryQuickFilters
            categories={categories}
            onSelectCategory={handleCategoryChange}
          />

          {/* Result count */}
          <p className="text-muted-foreground mb-6">
            Showing {visibleProducts.length} of {filteredProducts.length}{" "}
            filtered products (Total: {allProducts.length})
          </p>

          {/* Main products list */}
          <ProductsList products={visibleProducts} viewMode={viewMode} />

          {/* Load More button */}
          {visibleCount < filteredProducts.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleLoadMore}
                className="px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductsPage;
