import { Phone, ArrowLeft, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import AddToCartControl from "@/components/cart/AddToCartControl";
import type { Product } from "@/data/products";

interface Props {
    product: Product;
    contactPhone?: string;
}

const ProductInfo = ({ product, contactPhone }: Props) => {
    return (
        <div className="space-y-8">
            {/* Back + Title */}
            <div>
                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-4"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Products
                </Link>

                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                    {product.name}
                </h1>

                {product.price !== undefined && product.price !== null && (
                    <p className="text-xl font-semibold text-accent">
                        ₹{product.price}
                    </p>
                )}
            </div>

            {/* Key Features */}
            {Array.isArray(product.keyFeatures) &&
                product.keyFeatures.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="text-lg font-display font-semibold text-foreground">
                            Key Features
                        </h3>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {product.keyFeatures.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                    <CheckCircle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

            {/* FULL DESCRIPTION (HTML) */}
            {product.description && (
                <div className="space-y-3">
                    <h3 className="text-lg font-display font-semibold text-foreground">
                        Product Description
                    </h3>

                    <div
                        className="prose prose-sm sm:prose max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                            __html: product.description,
                        }}
                    />
                </div>
            )}

            {/* Cart + Call CTA */}
            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-display font-semibold text-foreground">
                    Interested in this product?
                </h3>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <AddToCartControl product={product} />
                    </div>

                    {contactPhone && (
                        <a
                            href={`tel:${contactPhone}`}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3
              rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium"
                        >
                            <Phone className="h-5 w-5" />
                            Call Now
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
