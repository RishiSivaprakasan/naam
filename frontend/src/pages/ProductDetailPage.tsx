import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductBreadcrumb from "@/components/product-detail/ProductBreadcrumb";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import { useCart } from "@/hooks/useCart";

import type { Product } from "@/data/products";
import { fetchProductById, fetchPublicProducts } from "@/lib/api";

const CART_KEY = "cartItems";

type RouteParams = {
  id: string;
};

const resolveCategory = (raw: any): string => {
  if (!raw && raw !== 0) return "";
  if (typeof raw === "string") return raw;
  if (typeof raw === "object") {
    if (typeof raw.name === "string" && raw.name.trim() !== "") return raw.name;
    if (raw.id !== undefined && raw.id !== null) return String(raw.id);
  }
  return String(raw ?? "");
};

const ProductDetailPage = () => {
  const { id } = useParams<RouteParams>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [cartQuantity, setCartQuantity] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  /* ================= LOAD PRODUCT ================= */

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    async function load() {
      if (!id) {
        setError("Invalid product id");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const res = await fetchProductById(id, { signal: controller.signal });
        if (!mounted) return;

        const normalized =
          res && typeof res === "object"
            ? (res.item ?? res.product ?? res)
            : null;

        setProduct(normalized ?? null);
      } catch (err) {
        console.warn("Primary fetch failed, falling back:", err);

        try {
          const list = await fetchPublicProducts({
            page: 1,
            perPage: 10,
            signal: controller.signal,
          });

          if (!mounted) return;

          const found =
            list?.items?.find((p: any) => String(p.id) === String(id)) ?? null;

          setProduct(found);
        } catch (err2) {
          console.error("Fallback fetch failed:", err2);
          if (!mounted) return;
          setError("Failed to load product");
          setProduct(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [id]);

  /* ================= RELATED PRODUCTS ================= */

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    if (!product) {
      setRelatedProducts([]);
      return;
    }

    async function loadRelated() {
      try {
        const categoryKey = resolveCategory(product.category);

        if (categoryKey) {
          const res = await fetchPublicProducts({
            page: 1,
            perPage: 12,
            category: categoryKey,
            signal: controller.signal,
          });

          if (!mounted) return;

          const related = (res.items ?? [])
            .filter((p: any) => String(p.id) !== String(product.id))
            .slice(0, 4);

          setRelatedProducts(related);
          return;
        }

        const res = await fetchPublicProducts({
          page: 1,
          perPage: 50,
          signal: controller.signal,
        });

        if (!mounted) return;

        const related = (res.items ?? [])
          .filter(
            (p: any) =>
              resolveCategory(p.category) ===
              resolveCategory(product.category) &&
              String(p.id) !== String(product.id)
          )
          .slice(0, 4);

        setRelatedProducts(related);
      } catch (err) {
        console.error("Failed to load related products:", err);
        if (mounted) setRelatedProducts([]);
      }
    }

    loadRelated();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [product]);

  /* ================= CART SYNC ================= */

  useEffect(() => {
    if (!product) {
      setCartQuantity(0);
      return;
    }

    try {
      const stored = localStorage.getItem(CART_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      const existing = parsed.find(
        (i: any) => String(i.id) === String(product.id)
      );

      setCartQuantity(existing ? Number(existing.quantity || 1) : 0);
    } catch {
      setCartQuantity(0);
    }
  }, [product]);

  /* ================= LOADING & ERROR ================= */

  if (loading) {
    return (
      <Layout>
        <section className="py-24 text-center">Loading product…</section>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <section className="py-24 text-center">
          <h1 className="text-2xl font-bold mb-4">Error</h1>
          <p className="text-destructive mb-6">{error}</p>
          <Link to="/products" className="btn-primary">
            Back to Products
          </Link>
        </section>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <section className="py-24 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/products" className="btn-primary">
            Back to Products
          </Link>
        </section>
      </Layout>
    );
  }

  /* ================= CART HANDLERS ================= */

  const updateCartQuantity = (qty: number) => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      const idx = parsed.findIndex(
        (i: any) => String(i.id) === String(product.id)
      );

      if (qty <= 0) {
        if (idx > -1) parsed.splice(idx, 1);
        localStorage.setItem(CART_KEY, JSON.stringify(parsed));
        setCartQuantity(0);
        return;
      }

      if (idx > -1) {
        parsed[idx].quantity = qty;
      } else {
        parsed.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: qty,
        });
      }

      localStorage.setItem(CART_KEY, JSON.stringify(parsed));
      setCartQuantity(qty);
    } catch (err) {
      console.error("Cart update failed:", err);
    }
  };

  const handleInitialAdd = () => {
    addToCart(product);
    setCartQuantity((q) => (q > 0 ? q + 1 : 1));
  };

  /* ================= RENDER ================= */

  const firstSrc =
    typeof product.image === "string" && product.image.trim() !== ""
      ? product.image
      : "/placeholder.png";

  const categoryLabel = resolveCategory(product.category);

  return (
    <Layout>
      <ProductBreadcrumb productName={product.name} />

      <section className="py-12 lg:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <ProductGallery
              image={firstSrc}
              name={product.name}
              category={categoryLabel}
              id={String(product.id)}
            />

            <ProductInfo
              product={product}
              cartQuantity={cartQuantity}
              onInitialAdd={handleInitialAdd}
              onIncrease={() => updateCartQuantity(cartQuantity + 1)}
              onDecrease={() => updateCartQuantity(cartQuantity - 1)}
              onViewCart={() => navigate("/cart")}
            />
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}
    </Layout>
  );
};

export default ProductDetailPage;
