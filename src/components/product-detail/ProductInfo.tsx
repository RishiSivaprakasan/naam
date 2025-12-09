import { Phone, Check, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AddToCartControl from "@/components/cart/AddToCartControl";
import type { Product } from "@/data/products";

interface Props {
    product: Product;
    cartQuantity: number;
    onInitialAdd: () => void;
    onIncrease: () => void;
    onDecrease: () => void;
    onViewCart: () => void;
    contactPhone: string;
}

const ProductInfo = ({
    product,
    cartQuantity,
    onInitialAdd,
    onIncrease,
    onDecrease,
    onViewCart,
    contactPhone,
}: Props) => {
    return (
        <div className="space-y-8">
            {/* Back + Title + Short Description */}
            <div>
                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-4"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Products
                </Link>

                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                    {product.name}
                </h1>


                <p className="text-lg text-muted-foreground">
                    {product.description}
                </p>
            </div>


            {/* Feature Tags (from product.features) */}
            {product.features && product.features.length > 0 && (
                <div className="space-y-3">
                    <h3 className="text-lg font-display font-semibold text-foreground">
                        Feature Highlights
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {product.features.map((feature, index) => (
                            <span
                                key={index}
                                className="inline-flex px-3 py-1 rounded-full bg-secondary/60 text-sm text-foreground"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Detailed Description */}
            {product.fullDescription && (
                <div className="space-y-3">
                    <h3 className="text-lg font-display font-semibold text-foreground">
                        Detailed Description
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                        {product.fullDescription}
                    </p>
                </div>
            )}

            {/* Additional Details (bullet list) */}
            {product.additionalDetails && product.additionalDetails.length > 0 && (
                <div className="space-y-3">
                    <h3 className="text-lg font-display font-semibold text-foreground">
                        Additional Details
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {product.additionalDetails.map((detail, index) => (
                            <li key={index}>{detail}</li>
                        ))}
                    </ul>
                </div>
            )}



            {/* Cart + Call CTA */}
            <div className="space-y-4">
                <h3 className="text-lg font-display font-semibold text-foreground">
                    Interested in this product?
                </h3>

                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Add / +/- control (still using your reusable component) */}
                    <div className="flex-1 flex items-center justify-center sm:justify-start">
                        <AddToCartControl product={product} />
                    </div>

                    <a
                        href={`tel:${contactPhone}`}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium"
                    >
                        <Phone className="h-5 w-5" />
                        Call Now
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
