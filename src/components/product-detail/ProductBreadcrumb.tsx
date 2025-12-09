import { Link } from "react-router-dom";

interface Props {
    productName: string;
}

const ProductBreadcrumb = ({ productName }: Props) => (
    <section className="py-4 bg-secondary/30 border-b border-border">
        <div className="container-section">
            <nav className="flex items-center gap-2 text-sm">
                <Link
                    to="/"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                >
                    Home
                </Link>
                <span className="text-muted-foreground">/</span>
                <Link
                    to="/products"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                >
                    Products
                </Link>
                <span className="text-muted-foreground">/</span>
                <span className="text-foreground font-medium">{productName}</span>
            </nav>
        </div>
    </section>
);

export default ProductBreadcrumb;