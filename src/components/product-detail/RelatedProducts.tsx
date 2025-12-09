import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

interface Props {
    products: Product[];
}

const RelatedProducts = ({ products }: Props) => {
    if (!products.length) return null;

    return (
        <section className="py-12 lg:py-20 bg-secondary/30">
            <div className="container-section">
                <h2 className="section-heading mb-12">
                    Related <span className="gradient-text">Products</span>
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((p) => (
                        <Link
                            key={p.id}
                            to={`/products/${p.id}`}
                            className="card-product group"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                            </div>
                            <div className="p-5 space-y-2">
                                <h3 className="font-display font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">
                                    {p.name}
                                </h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-accent">{p.price}</span>
                                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RelatedProducts;