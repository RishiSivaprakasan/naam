import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import AddToCartControl from "@/components/cart/AddToCartControl";
import { fetchPublicProducts } from "@/lib/api";

interface Props {
    products?: Product[] | null;
    initialPage?: number;
    perPage?: number;
    q?: string;
    category?: string;
    shortDescrition?: string;
    onLoaded?: (items: Product[], total?: number) => void;
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
});

const ProductsList: React.FC<Props> = ({
    products: productsProp = null,
    initialPage = 1,
    perPage = 12,
    q,
    category,
    onLoaded,
}) => {
    const usePropProducts =
        Array.isArray(productsProp) && productsProp.length > 0;

    const [items, setItems] = useState<Product[]>(productsProp ?? []);
    const [loading, setLoading] = useState(!usePropProducts);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState(initialPage);
    const [total, setTotal] = useState<number | null>(null);

    /* ================= FETCH ================= */

    useEffect(() => {
        if (usePropProducts) {
            setItems(productsProp as Product[]);
            setTotal((productsProp as Product[]).length);
            setLoading(false);
            onLoaded?.(productsProp as Product[], productsProp?.length);
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetchPublicProducts({
            page,
            perPage,
            q,
            category,
            signal: controller.signal,
        })
            .then((res: any) => {
                const list = Array.isArray(res?.items) ? res.items : [];
                setItems(list);
                setTotal(typeof res?.total === "number" ? res.total : list.length);
                onLoaded?.(list, res?.total);
            })
            .catch((err: any) => {
                if (err?.name === "AbortError") return;

                console.error("ProductsList error:", err);
                setError(err?.message ?? "Failed to load products");
                setItems([]);
                setTotal(0);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [usePropProducts, page, perPage, q, category]);

    /* ================= STATES ================= */

    if (loading) {
        return (
            <div className="text-center py-20">
                <p className="text-lg text-muted-foreground">Loading products…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20">
                <p className="text-lg text-destructive mb-2">Failed to load products</p>
                <p className="text-sm text-muted-foreground">{error}</p>
            </div>
        );
    }

    if (!items.length) {
        return (
            <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">No products found</p>
            </div>
        );
    }

    /* ================= RENDER ================= */

    return (
        <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((product) => {
                    const categoryLabel =
                        typeof product.category === "string"
                            ? product.category
                            : product.category?.name ?? null;

                    return (
                        <div key={product.id} className="card-product group flex flex-col">
                            <Link
                                to={`/products/${product.slug}`}
                                className="block"
                                aria-label={`View ${product.name}`}
                            >
                                <div className="relative h-[220px] overflow-hidden rounded-t-xl bg-muted">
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
                                </div>

                                <div className="p-5 space-y-3">
                                    <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-2">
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

                                    {product.price != null && (
                                        <div className="text-sm font-semibold text-foreground">
                                            {currencyFormatter.format(Number(product.price))}
                                        </div>
                                    )}
                                </div>
                            </Link>

                            <div className="px-5 pb-4 mt-auto flex items-center justify-between">
                                <Link
                                    to={`/products/${product.slug}`}
                                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors"
                                >
                                    View Details
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>

                                <AddToCartControl product={product} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Pagination */}
            {typeof total === "number" && total > perPage && (
                <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                        className="px-3 py-1 rounded border"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page <= 1}
                    >
                        Prev
                    </button>

                    {Array.from(
                        { length: Math.ceil(total / perPage) },
                        (_, i) => i + 1
                    ).map((p) => (
                        <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`px-3 py-1 rounded ${p === page ? "bg-accent text-white" : "border"
                                }`}
                        >
                            {p}
                        </button>
                    ))}

                    <button
                        className="px-3 py-1 rounded border"
                        onClick={() =>
                            setPage((p) => Math.min(Math.ceil(total / perPage), p + 1))
                        }
                        disabled={page >= Math.ceil(total / perPage)}
                    >
                        Next
                    </button>
                </div>
            )}
        </>
    );
};

export default ProductsList;
