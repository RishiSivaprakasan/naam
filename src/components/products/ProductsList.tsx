import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import type { ViewMode } from "@/pages/ProductsPage";
import AddToCartControl from "@/components/cart/AddToCartControl";

interface Props {
    products: Product[];
    viewMode: ViewMode;
}

const ProductsList = ({ products, viewMode }: Props) => {
    if (products.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-xl text-muted-foreground mb-4">
                    No products found
                </p>
            </div>
        );
    }

    // 🔹 GRID VIEW
    if (viewMode === "grid") {
        return (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="card-product group flex flex-col"
                    >
                        <Link to={`/products/${product.id}`} className="block">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 rounded-full bg-accent/90 text-accent-foreground text-xs font-semibold">
                                        {product.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5 space-y-3">
                                <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-2">
                                    {product.name}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {product.description}
                                </p>
                            </div>
                        </Link>

                        <div className="px-5 pb-4 pt-0 mt-auto flex items-center justify-between gap-3">
                            <Link
                                to={`/products/${product.id}`}
                                className="flex items-center gap-1 text-sm text-muted-foreground group-hover:text-accent transition-colors"
                            >
                                View Details
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>

                            {/* 🔁 Shared Add / +/- control */}
                            <AddToCartControl product={product} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // 🔹 LIST VIEW
    return (
        <div className="space-y-4">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-card border border-border hover:border-accent hover:shadow-lg transition-all group"
                >
                    <Link
                        to={`/products/${product.id}`}
                        className="flex flex-col sm:flex-row gap-4 flex-1"
                    >
                        <div className="relative w-full sm:w-48 h-48 sm:h-36 flex-shrink-0 overflow-hidden rounded-lg">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <span className="inline-block px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-2">
                                        {product.category}
                                    </span>
                                    <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors">
                                        {product.name}
                                    </h3>
                                </div>
                                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                {product.description}
                            </p>
                            <p className="text-sm font-medium text-accent">
                                {product.price}
                            </p>
                        </div>
                    </Link>

                    <div className="flex sm:flex-col gap-2 sm:justify-between sm:items-stretch">
                        {/* 🔁 Shared Add / +/- control */}
                        <AddToCartControl product={product} />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductsList;
