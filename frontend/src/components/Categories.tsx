// src/components/Categories.tsx
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { fetchPublicCategories, fetchPublicProducts } from "@/lib/api";
import type { Category, Product } from "@/data/products";

const PLACEHOLDER = "/placeholder.png";

type LocalCategory = Category & {
  slug?: string;
  image?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  productCount?: number;
};

const Categories: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  /* ---------------------------------------------
     RESPONSIVE BREAKPOINTS (FIXED)
  --------------------------------------------- */
  const getItemsVisibleForWidth = (w: number) => {
    if (w < 640) return 1;       // mobile
    if (w < 1280) return 2;      // tablet + small desktop
    return 3;                   // large desktop
  };

  const [itemsVisible, setItemsVisible] = useState<number>(() => {
    if (typeof window === "undefined") return 3;
    return getItemsVisibleForWidth(window.innerWidth);
  });

  const cardWidthPercent = 100 / itemsVisible;

  const [categories, setCategories] = useState<LocalCategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalCards = categories.length;
  const maxIndex = Math.max(0, totalCards - itemsVisible);

  const next = () =>
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prev = () =>
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    let raf = 0;

    const handleResize = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nextCount = getItemsVisibleForWidth(window.innerWidth);
        setItemsVisible((prev) => (prev === nextCount ? prev : nextCount));
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* ---------------------------------------------
     DATA LOADING
  --------------------------------------------- */
  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const [catsRes, prodsRes] = await Promise.all([
          fetchPublicCategories({ signal: controller.signal }),
          fetchPublicProducts({ page: 1, perPage: 12, signal: controller.signal }),
        ]);

        if (!mounted) return;

        const catsArr: any[] =
          Array.isArray(catsRes)
            ? catsRes
            : Array.isArray((catsRes as any).items)
              ? (catsRes as any).items
              : Array.isArray((catsRes as any).data)
                ? (catsRes as any).data
                : [];

        const normalizedCats: LocalCategory[] = catsArr.map((c: any) =>
          typeof c === "string"
            ? ({ id: c, name: c } as LocalCategory)
            : ({
              id: c.id ?? c._id ?? "",
              name: c.name ?? "",
              slug: c.slug,
              imageUrl: c.imageUrl ?? c.image ?? null,
              description: c.description ?? null,
              productCount:
                typeof c.productCount === "number"
                  ? c.productCount
                  : undefined,
            })
        );

        const prodsArr: Product[] =
          Array.isArray(prodsRes)
            ? prodsRes
            : Array.isArray((prodsRes as any).items)
              ? (prodsRes as any).items
              : [];

        setCategories(normalizedCats);
        setProducts(prodsArr);
        setCurrentIndex(0);
      } catch (err: any) {
        if (err?.name !== "AbortError") {
          setError(err?.message ?? "Failed to load categories");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const resolveProductCategoryValue = (p: any) =>
    typeof p?.category === "string"
      ? p.category
      : p?.category?.slug ?? p?.category?.id ?? p?.category?.name ?? "";

  const getCount = (category: LocalCategory) => {
    if (typeof category.productCount === "number") {
      return category.productCount;
    }

    const key = String(category.slug ?? category.id ?? "").toLowerCase();
    return products.filter(
      (p) =>
        resolveProductCategoryValue(p).toLowerCase() === key
    ).length;
  };

  /* ---------------------------------------------
     LOADING STATE
  --------------------------------------------- */
  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="container-section text-center">
          <h2 className="section-heading">Loading Categories…</h2>
        </div>
      </section>
    );
  }

  /* ---------------------------------------------
     RENDER
  --------------------------------------------- */
  return (
    <section id="categories" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
            Product Categories
          </span>
          <h2 className="section-heading">
            Shop By <span className="gradient-text">Popular Category</span>
          </h2>
          <p className="section-subheading">
            Browse our industrial safety, hygiene, and automation products.
          </p>
        </motion.div>

        <div className="relative flex items-center">
          {/* PREV */}
          <button
            onClick={prev}
            className="absolute left-2 sm:left-0 z-10 w-10 h-10 rounded-full border bg-card shadow-md"
          >
            <ChevronLeft />
          </button>

          <div
            ref={containerRef}
            className="overflow-hidden w-full px-2 sm:px-8 lg:px-12"
          >
            <div
              className="flex gap-4 transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * cardWidthPercent
                  }%)`,
                width: `${(categories.length * 100) / itemsVisible}%`,
              }}
            >
              {categories.map((category) => {
                const productCount = getCount(category);

                return (
                  <motion.div
                    key={String(category.id)}
                    className="relative"
                    style={{
                      flex: `0 0 ${cardWidthPercent}%`,
                      minWidth: "280px",
                      maxWidth: "420px",
                    }}
                    whileHover={{ y: -6 }}
                  >
                    <Link
                      to={`/products?category=${category.slug ?? category.id}`}
                      className="card-category group block"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                        <img
                          src={category.imageUrl ?? PLACEHOLDER}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                      </div>

                      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-primary-foreground">
                          {category.name}
                        </h3>
                        {category.description && (
                          <p className="text-sm text-primary-foreground/70 line-clamp-2">
                            {category.description}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-accent mt-2">
                          {productCount} Products
                        </p>
                      </div>

                      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <ArrowUpRight className="text-accent-foreground" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* NEXT */}
          <button
            onClick={next}
            className="absolute right-2 sm:right-0 z-10 w-10 h-10 rounded-full border bg-card shadow-md"
          >
            <ChevronRight />
          </button>
        </div>

        {error && (
          <p className="text-center text-destructive mt-6">
            Error: {error}
          </p>
        )}
      </div>
    </section>
  );
};

export default Categories;
