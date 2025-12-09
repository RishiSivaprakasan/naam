import { ArrowRight, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useNavigate } from "react-router-dom";
import AddToCartControl from "@/components/cart/AddToCartControl";

export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      console.warn("onAddToCart was not provided to ProductCard");
    }
  };

  return (
    <article className="card-product group">
      {/* Image Container */}
      <div className="relative aspect-[3/2] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
            {product.category}
          </span>
        </div>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
              Best Seller
            </span>
          </div>
        )}

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <button
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            Read More
            <ArrowRight className="h-4 w-4" />
          </button>

        </div>
      </div>
    </article>
  );
};

export default ProductCard;
