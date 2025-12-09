import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { categories, allProducts } from "@/data/products";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// 🔗 Map category.id -> actual Product.category value
// 🔗 Map category.id -> actual Product.category value
const CATEGORY_FILTER_MAP: Record<string, string> = {
  mats: "Industrial Mats",
  hygiene: "Hygiene Products",
  "fire-safety": "Fire Safety",
  "lockout-tagout": "Lockout Tagout",
  ladders: "Safety Ladders",
  automation: "Automation",
  "safety-tools": "Safety Tools",
  lighting: "Lighting",
  "waste-management": "Waste Management",

  // New categories
  "traffic-safety": "Traffic Safety Products",
  "first-aid": "First Aid Center",
  "eye-wash-shower": "SS Eye Wash Shower",
  "gas-detector": "Online Gas Detector",
  "industrial-fans": "Industrial Fan Wireness",
};

// ✅ Use id-based mapping so it matches products correctly
const getCategoryProductCount = (categoryId: string) => {
  const filterCategory = CATEGORY_FILTER_MAP[categoryId];
  if (!filterCategory) return 0;

  return allProducts.filter(
    (p) => p.category.toLowerCase() === filterCategory.toLowerCase()
  ).length;
};

const CategoriesPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              Product Categories
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Shop By <span className="text-accent">Category</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Browse through our comprehensive range of industrial safety,
              hygiene, and automation products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container-section">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((category) => {
              const filterCategory =
                CATEGORY_FILTER_MAP[category.id] ?? "all";
              const count =
                getCategoryProductCount(category.id) || category.productCount; // Fallback to placeholder is not strictly needed but kept for safety

              return (
                <motion.div
                  key={category.id}
                  variants={itemVariants}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <Link
                    to={`/products?category=${encodeURIComponent(
                      filterCategory
                    )}`}
                    className="card-category group relative block h-full"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      //  // Optional: Uncomment to add category-specific images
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
                          {count} Products
                        </p>
                      </div>
                    </div>

                    {/* Hover Border Effect */}
                    <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container-section">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="section-heading mb-6">
              Can&apos;t Find What You&apos;re{" "}
              <span className="gradient-text">Looking For?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              We have a vast range of industrial safety products. Contact us with
              your specific requirements and our team will help you find the
              perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary">
                View All Products
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors font-medium"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CategoriesPage;