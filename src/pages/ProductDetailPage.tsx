import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { allProducts, contactInfo, type Product } from "@/data/products";
import ProductBreadcrumb from "@/components/product-detail/ProductBreadcrumb";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import { useCart } from "@/hooks/useCart";

const CART_KEY = "cartItems";

type RouteParams = {
  id: string;
};

const ProductDetailPage = () => {
  const { id } = useParams<RouteParams>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = allProducts.find((p) => p.id === id) || null;
  const [cartQuantity, setCartQuantity] = useState<number>(0);

  // Load quantity from localStorage when product changes
  useEffect(() => {
    if (!product) return;

    try {
      const stored = localStorage.getItem(CART_KEY);
      if (!stored) {
        setCartQuantity(0);
        return;
      }

      const parsed = JSON.parse(stored);
      const existing = parsed.find((item: any) => item.id === product.id);

      setCartQuantity(existing ? existing.quantity || 1 : 0);
    } catch (err) {
      console.error("Error reading cart for product detail", err);
      setCartQuantity(0);
    }
  }, [product]);

  if (!product) {
    return (
      <Layout>
        <section className="py-20 lg:py-32 bg-background">
          <div className="container-section text-center">
            <h1 className="text-3xl font-display font-bold text-foreground mb-4">
              Product Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              The product you're looking for doesn't exist.
            </p>
            <Link
              to="/products"
              className="btn-primary inline-flex items-center justify-center"
            >
              Back to Products
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  // Helper to sync quantity with localStorage + state
  const updateCartQuantity = (newQty: number) => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      const index = parsed.findIndex((item: any) => item.id === product.id);

      if (newQty <= 0) {
        if (index > -1) parsed.splice(index, 1);
        localStorage.setItem(CART_KEY, JSON.stringify(parsed));
        setCartQuantity(0);
        return;
      }

      if (index > -1) {
        parsed[index].quantity = newQty;
      } else {
        parsed.push({ ...product, quantity: newQty });
      }

      localStorage.setItem(CART_KEY, JSON.stringify(parsed));
      setCartQuantity(newQty);
    } catch (err) {
      console.error("Error updating quantity in cart", err);
    }
  };

  // First "Add to Cart" click – uses global hook (toast + Go to Cart)
  const handleInitialAdd = () => {
    addToCart(product);
    setCartQuantity((prev) => (prev > 0 ? prev + 1 : 1));
  };

  const handleIncrease = () => {
    updateCartQuantity(cartQuantity + 1);
  };

  const handleDecrease = () => {
    if (cartQuantity > 0) {
      updateCartQuantity(cartQuantity - 1);
    }
  };

  const handleViewCart = () => navigate("/cart");

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      {/* Breadcrumb */}
      <ProductBreadcrumb productName={product.name} />

      {/* Main product section */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Gallery */}
            <ProductGallery
              image={product.image}
              name={product.name}
              category={product.category}
            />

            {/* Right: Info + cart + call */}
            <ProductInfo
              product={product}
              contactPhone={contactInfo.phone}
              cartQuantity={cartQuantity}
              onInitialAdd={handleInitialAdd}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onViewCart={handleViewCart}
            />
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}
    </Layout>
  );
};

export default ProductDetailPage;
