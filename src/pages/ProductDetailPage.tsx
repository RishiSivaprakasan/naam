import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { allProducts } from '@/data/products';
import { ArrowLeft, Check, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '@/data/products';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = allProducts.find(p => p.id === id);

  if (!product) {
    return (
      <Layout>
        <section className="py-20 lg:py-32 bg-background">
          <div className="container-section text-center">
            <h1 className="text-3xl font-display font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Link to="/products" className="btn-primary">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Products
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  // Get related products from same category
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="py-4 bg-secondary/30 border-b border-border">
        <div className="container-section">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">
              Products
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-semibold shadow-lg">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-4"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Products
                </Link>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {product.description}
                </p>
              </div>

              {/* Specifications */}
              {product.specifications && product.specifications.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-display font-semibold text-foreground">
                    Key Features
                  </h3>
                  <ul className="grid gap-3">
                    {product.specifications.map((spec, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Check className="h-4 w-4 text-accent" />
                        </div>
                        <span className="text-foreground">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Price */}
              <div className="p-6 rounded-xl bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Price</p>
                <p className="text-2xl font-display font-bold text-accent">{product.price}</p>
              </div>

              {/* Contact CTA */}
              <div className="space-y-4">
                <h3 className="text-lg font-display font-semibold text-foreground">
                  Interested in this product?
                </h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact" className="btn-primary flex-1 text-center">
                    Request a Quote
                  </Link>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium"
                  >
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </div>
                <a
                  href={`mailto:${contactInfo.email}?subject=Inquiry about ${product.name}`}
                  className="flex items-center justify-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 lg:py-20 bg-secondary/30">
          <div className="container-section">
            <h2 className="section-heading mb-12">
              Related <span className="gradient-text">Products</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="card-product group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-display font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-accent">{product.price}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetailPage;
