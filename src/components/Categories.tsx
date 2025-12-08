import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';

const Categories = () => {
  return (
    <section id="categories" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
            Product Categories
          </span>
          <h2 className="section-heading">
            Shop By <span className="gradient-text">Popular Category</span>
          </h2>
          <p className="section-subheading mx-auto">
            Browse through our comprehensive range of industrial safety, hygiene, and automation products.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <article
              key={category.id}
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
                    {category.productCount} Products
                  </p>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
