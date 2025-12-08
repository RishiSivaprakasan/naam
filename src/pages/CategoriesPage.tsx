import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { categories, allProducts } from '@/data/products';
import { ArrowUpRight } from 'lucide-react';

const CategoriesPage = () => {
  // Get actual product count for each category
  const getCategoryProductCount = (categoryName: string) => {
    return allProducts.filter(p => 
      p.category.toLowerCase() === categoryName.toLowerCase() ||
      p.category.toLowerCase().includes(categoryName.toLowerCase().split(' ')[0])
    ).length;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              Product Categories
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Shop By <span className="text-accent">Category</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Browse through our comprehensive range of industrial safety, hygiene, and automation products.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container-section">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="card-category group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display font-bold text-xl text-primary-foreground">
                        {category.name}
                      </h3>
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                        <ArrowUpRight className="h-5 w-5 text-accent-foreground" />
                      </div>
                    </div>
                    <p className="text-sm text-primary-foreground/70 line-clamp-2">
                      {category.description}
                    </p>
                    <p className="text-xs font-semibold text-accent">
                      {getCategoryProductCount(category.name) || category.productCount} Products
                    </p>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container-section text-center">
          <h2 className="section-heading mb-6">
            Can't Find What You're <span className="gradient-text">Looking For?</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            We have a vast range of industrial safety products. Contact us with your specific requirements 
            and our team will help you find the perfect solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary">
              View All Products
            </Link>
            <Link to="/contact" className="px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CategoriesPage;
