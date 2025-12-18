import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import type { Category, Product } from "@/data/products";
import { fetchPublicCategories, fetchPublicProducts } from "@/lib/api";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function resolveProductCategoryName(product: any): string | undefined {
  if (!product) return undefined;

  if (typeof product.category === "string") {
    const s = product.category.trim();
    if (!s || s.toLowerCase() === "unknown") return undefined;
    return s;
  }

  if (product.category && typeof product.category === "object") {
    if (product.category.name) return String(product.category.name);
    if (product.category.title) return String(product.category.title);
    if (product.category.id) return String(product.category.id);
  }

  if (product.categoryId) return String(product.categoryId);
  if (product.cat) return String(product.cat);

  return undefined;
}

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [productsError, setProductsError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    setLoadingCategories(true);
    setCategoriesError(null);

    fetchPublicCategories({ signal: controller.signal })
      .then((res: any) => {
        if (!mounted) return;
        const arr =
          Array.isArray(res)
            ? res
            : Array.isArray(res?.items)
              ? res.items
              : Array.isArray(res?.data)
                ? res.data
                : Array.isArray(res?.categories)
                  ? res.categories
                  : [];

        const normalized = arr.map((c: any) =>
          typeof c === "string"
            ? { id: c, name: c }
            : {
              id: String(c.id ?? c._id ?? c.name ?? ""),
              name: c.name ?? String(c.id ?? c._id ?? ""),
              image: c.image ?? c.imageUrl ?? null,
              imageUrl: c.imageUrl ?? c.image ?? null,
              description: c.description ?? null,
              productCount: typeof c.productCount === "number" ? c.productCount : undefined,
            }
        );

        setCategories(normalized as Category[]);
      })
      .catch((err: any) => {
        if (!mounted) return;
        console.error("fetchPublicCategories error:", err);
        setCategoriesError(err?.message ?? "Failed to load categories");
        setCategories([]);
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingCategories(false);
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    setLoadingProducts(true);
    setProductsError(null);

    fetchPublicProducts({ page: 1, perPage: 12, signal: controller.signal })
      .then((res: any) => {
        if (!mounted) return;
        const arr: any[] =
          Array.isArray(res)
            ? res
            : Array.isArray(res?.items)
              ? res.items
              : Array.isArray(res?.data)
                ? res.data
                : [];
        setProducts(arr as Product[]);
      })
      .catch((err: any) => {
        if (!mounted) return;
        console.error("fetchPublicProducts error:", err);
        setProductsError(err?.message ?? "Failed to load products");
        setProducts([]);
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingProducts(false);
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const getCategoryProductCount = (category: Category) => {
    const catId = String(category.id ?? "").toLowerCase();
    const catName = String(category.name ?? "").toLowerCase();

    const count = products.reduce((acc, p) => {
      const resolved = resolveProductCategoryName(p) ?? "";
      const r = String(resolved).toLowerCase();

      if (!r) return acc;

      if (r === catName || r === catId) return acc + 1;

      // safe null checks before accessing p.category fields
      const pCategory = p?.category;
      if (pCategory && typeof pCategory === "object") {
        if (String((pCategory as any).id ?? "").toLowerCase() === catId) return acc + 1;
        if (String((pCategory as any).name ?? "").toLowerCase() === catName) return acc + 1;
      }

      return acc;
    }, 0);

    if (count > 0) return count;
    return (category as any).productCount ?? 0;
  };

  if (loadingCategories && loadingProducts) {
    return (
      <Layout>
        <section className="py-20 lg:py-32 bg-background">
          <div className="container-section text-center">
            <div className="text-lg">Loading categories…</div>
          </div>
        </section>
      </Layout>
    );
  }

  if (categoriesError && productsError) {
    return (
      <Layout>
        <section className="py-20 lg:py-32 bg-background">
          <div className="container-section text-center">
            <h1 className="text-2xl font-display font-bold mb-4">Unable to load data</h1>
            <p className="text-destructive mb-6">
              {categoriesError}; {productsError}
            </p>
            <Link to="/products" className="btn-primary inline-flex items-center justify-center">
              View Products
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

  return (
    <Layout>
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              Product Categories
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Shop By <span className="text-accent">Category</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Browse through our comprehensive range of industrial safety, hygiene, and automation products.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container-section">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((category) => {
              const count = getCategoryProductCount(category);


              return (
                <motion.div
                  key={category.id}
                  variants={itemVariants}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <Link
                    to={`/products?category=${encodeURIComponent(String(category.id))}`}
                    className="card-category group relative block h-full"
                  >
                    <div className="relative aspect-[4/3]  rounded-2xl bg-muted-foreground/10">
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          const el = e.currentTarget as HTMLImageElement;
                          if (!el.src.includes("/placeholder.png")) el.src = "/placeholder.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display font-bold text-xl text-primary-foreground">{category.name}</h3>
                          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                            <ArrowUpRight className="h-5 w-5 text-accent-foreground" />
                          </div>
                        </div>
                        {category.description && (
                          <p className="text-sm text-primary-foreground/70 line-clamp-2">{category.description}</p>
                        )}
                        <p className="text-xs font-semibold text-accent">{count} Products</p>
                      </div>
                    </div>

                    <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container-section">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="section-heading mb-6">
              Can't Find What You're <span className="gradient-text">Looking For?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              We have a vast range of industrial safety products. Contact us with your specific requirements and our team will help you find the perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary">
                View All Products
              </Link>
              <Link to="/contact" className="px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CategoriesPage;
