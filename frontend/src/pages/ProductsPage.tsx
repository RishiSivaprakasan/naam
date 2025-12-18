// src/pages/ProductsPage.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CategoryQuickFilters from "@/components/products/CategoryQuickFilters";
import ProductsList from "@/components/products/ProductsList";
import Layout from "@/components/Layout";
import { fetchPublicProducts } from "@/lib/api";
import type { Category, Product } from "@/data/products";
import ProductsHero from "@/components/products/ProductsHero";

const DEFAULT_PER_PAGE = 12;

type Props = {
  /** List of categories used by CategoryQuickFilters (id and name required) */
  categories: Category[];
};

const getQueryParam = (search: string, key: string, fallback: string | null = null) => {
  const params = new URLSearchParams(search);
  return params.get(key) ?? fallback;
};


const ProductsPage: React.FC<Props> = ({ categories }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // read initial state from URL
  const initialCategory = getQueryParam(location.search, "category", "all") ?? "all";
  const initialPage = Number(getQueryParam(location.search, "page", "1")) || 1;

  const [category, setCategory] = useState<string>(initialCategory);
  const [page, setPage] = useState<number>(initialPage);
  const [perPage] = useState<number>(DEFAULT_PER_PAGE);

  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Keep URL in sync when category or page changes
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (category && category !== "all") params.set("category", category);
    else params.delete("category");

    if (page && page > 1) params.set("page", String(page));
    else params.delete("page");

    const newSearch = params.toString();
    const currentSearch = location.search.startsWith("?") ? location.search.slice(1) : location.search;

    if (newSearch !== currentSearch) {
      navigate({ pathname: "/products", search: newSearch ? `?${newSearch}` : "" }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, page]);

  // Fetch products (cancellable) — useCallback so effects/reference-stability are sane
  const loadProducts = useCallback(
    async (opts?: { category?: string; page?: number }) => {
      const c = opts?.category ?? category;
      const p = opts?.page ?? page;

      setLoading(true);
      setError(null);

      const controller = new AbortController();
      try {
        // If backend expects "all" to mean no category, pass undefined
        const categoryParam = c && c !== "all" ? c : undefined;

        const res = await fetchPublicProducts({
          category: categoryParam,
          page: p,
          perPage,
          signal: controller.signal,
        });

        const items = Array.isArray(res?.items) ? res.items : [];
        setProducts(items);
        setTotal(typeof res?.total === "number" ? res.total : items.length);
      } catch (err: any) {
        if (err?.name === "AbortError") {
          // aborted — ignore
          return;
        }
        console.error("ProductsPage: failed to load products", err);
        setProducts([]);
        setTotal(0);
        setError(err?.message ?? "Failed to load products");
      } finally {
        setLoading(false);
      }

      return () => controller.abort();
    },
    [category, page, perPage]
  );

  // initial load & reload when category/page changes
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const categoryParam = category && category !== "all" ? category : undefined;
        const res = await fetchPublicProducts({
          category: categoryParam,
          page,
          perPage,
          signal: controller.signal,
        });

        if (cancelled) return;

        const items = Array.isArray(res?.items) ? res.items : [];
        setProducts(items);
        setTotal(typeof res?.total === "number" ? res.total : items.length);
      } catch (err: any) {
        if (err?.name === "AbortError") return;
        console.error("ProductsPage initial fetch failed", err);
        setProducts([]);
        setTotal(0);
        setError(err?.message ?? "Failed to load products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [category, page, perPage]);

  // Handler when CategoryQuickFilters reports selection
  const handleSelectCategory = (value: string) => {
    // value is expected to be a stable key (category.id or slug). Use "all" as default.
    const next = value && value.trim() !== "" ? value : "all";
    setCategory(next);
    setPage(1); // reset paging when category changes
  };

  // Pagination control exposed to e.g. a pager component or buttons
  const handleSetPage = (p: number) => {
    if (p < 1) p = 1;
    setPage(p);
  };

  // Expose an onLoaded handler in case ProductsList wants to update parent totals
  const handleProductsLoaded = (items: Product[], tot?: number) => {
    setProducts(items);
    if (typeof tot === "number") setTotal(tot);
  };

  // UI: simple header + filters + product list
  return (
    <Layout>
      <ProductsHero />
      <section className="py-8 lg:py-12 bg-background">
        <div className="container-section">
          <CategoryQuickFilters
            categories={categories}
            onSelectCategory={handleSelectCategory}
            scrollToTopOnSelect
          />

          <div className="mt-8">
            {loading && (
              <div className="text-center py-12">
                <div className="text-lg">Loading products…</div>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <p className="text-destructive mb-4">{error}</p>
              </div>
            )}

            {!loading && !error && (
              <>
                <ProductsList
                  products={products}
                  initialPage={page}
                  perPage={perPage}
                  onLoaded={handleProductsLoaded}
                />

                {/* Pagination (simple) */}
                {typeof total === "number" && total > perPage && (
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <button
                      className="px-3 py-1 rounded border"
                      onClick={() => handleSetPage(Math.max(1, page - 1))}
                      disabled={page <= 1}
                    >
                      Prev
                    </button>

                    {Array.from({ length: Math.ceil(total / perPage) }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => handleSetPage(p)}
                        className={`px-3 py-1 rounded ${p === page ? "bg-accent text-white" : "border"}`}
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      className="px-3 py-1 rounded border"
                      onClick={() => handleSetPage(Math.min(Math.ceil(total / perPage), page + 1))}
                      disabled={page >= Math.ceil(total / perPage)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductsPage;
