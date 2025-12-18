import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface ProductCardProps {
  product: {
    id: number;
    name: string;
    slug: string;
    price?: string | number | null;
    imageUrl?: string | null;
    shortDescription?: string | null;
    category?: {
      name?: string;
      slug?: string;
    } | null;
    orderCount?: number | null;
    totalQuantity?: number | null;
  };
  onAddToCart?: (product: any) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleAddClick = () => {
    onAddToCart?.(product);
  };

  const categoryLabel =
    product.category?.name || product.category?.slug || "";

  const isBestSeller =
    typeof product.orderCount === "number" && product.orderCount > 0;

  return (
    <article className="card-product group w-full">
      {/* IMAGE */}
      <div className="relative overflow-hidden bg-secondary rounded-md
                      h-[180px] sm:h-[220px] md:h-[250px] lg:h-[280px]">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
            No image
          </div>
        )}

        {categoryLabel && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
              {categoryLabel}
            </span>
          </div>
        )}

        {isBestSeller && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
              Best Seller
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-6 space-y-3">
        <h3 className="font-display font-semibold text-base sm:text-lg text-foreground
                       group-hover:text-accent transition-colors line-clamp-1">
          {product.name}
        </h3>

        {product.shortDescription && (
          <p
            className="text-sm text-muted-foreground line-clamp-2"
            dangerouslySetInnerHTML={{
              __html: product.shortDescription,
            }}
          />
        )}

        <div className="flex items-center justify-between">
          <button
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent
                       hover:gap-3 transition-all"
            onClick={() => navigate(`/products/${product.slug}`)}
          >
            Read More
            <ArrowRight className="h-4 w-4" />
          </button>

          {onAddToCart && (
            <button
              onClick={handleAddClick}
              className="ml-3 inline-flex items-center gap-2 text-sm font-semibold
                         bg-primary px-3 py-1 rounded text-primary-foreground"
            >
              Add
            </button>
          )}
        </div>

        {typeof product.orderCount === "number" && (
          <div className="text-xs text-muted-foreground mt-2">
            <span className="font-medium">{product.orderCount}</span> orders •{" "}
            <span className="font-medium">
              {product.totalQuantity ?? 0}
            </span>{" "}
            units sold
          </div>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
