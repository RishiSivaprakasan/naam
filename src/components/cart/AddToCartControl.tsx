import { Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

interface AddToCartControlProps {
    product: Product;
    size?: "sm" | "md"; // optional styling variant
}

const AddToCartControl = ({ product, size = "md" }: AddToCartControlProps) => {
    const { addToCart, increment, decrement, getItemQuantity } = useCart();
    const quantity = getItemQuantity(product.id);

    const baseBtn =
        "flex items-center justify-center rounded-full border border-border transition-colors";
    const sizeClasses = size === "sm" ? "h-8 w-8" : "h-9 w-9";

    if (!quantity) {
        // Not in cart → show Add button
        return (
            <button
                onClick={() => addToCart(product)}
                className={cn(
                    "flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors",
                    size === "sm" && "px-3 py-1 text-xs"
                )}
            >
                <ShoppingCart className="h-4 w-4" />
                Add
            </button>
        );
    }

    // In cart → show - qty +
    return (
        <div className="inline-flex items-center gap-2">
            <button
                onClick={() => decrement(product.id)}
                disabled={quantity === 1}
                className={cn(
                    baseBtn,
                    sizeClasses,
                    quantity === 1
                        ? "text-muted-foreground border-border/50 cursor-not-allowed"
                        : "hover:border-accent hover:bg-accent hover:text-accent-foreground cursor-pointer"
                )}
            >
                <Minus className="h-4 w-4" />
            </button>

            <span className="min-w-[2rem] text-center text-sm font-medium">
                {quantity}
            </span>

            <button
                onClick={() => increment(product.id)}
                className={cn(
                    baseBtn,
                    sizeClasses,
                    "hover:border-accent hover:bg-accent hover:text-accent-foreground"
                )}
            >
                <Plus className="h-4 w-4" />
            </button>
        </div>
    );
};

export default AddToCartControl;
