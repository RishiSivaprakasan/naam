import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/data/products";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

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
  "traffic-safety": "Traffic Safety Products",
  "first-aid": "First Aid Center",
  "eye-wash-shower": "SS Eye Wash Shower",
  "gas-detector": "Online Gas Detector",
  "industrial-fans": "Industrial Fan Wireness",
};

const Categories = () => {
  const cardWidthPercent = 100 / 3; // 3 visible items
  const totalCards = categories.length;
  const maxIndex = totalCards - 3;

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(next, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="categories" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
            Product Categories
          </span>
          <h2 className="section-heading">
            Shop By <span className="gradient-text">Popular Category</span>
          </h2>
          <p className="section-subheading mx-auto">
            Browse through our comprehensive range of industrial safety, hygiene,
            and automation products.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative flex items-center">
          {/* Prev */}
          <button
            onClick={prev}
            className="absolute left-0 z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all bg-card shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Track */}
          <div className="overflow-hidden w-full px-16">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * cardWidthPercent}%)` }}
            >
              {categories.map((category) => {
                const filterCategory = CATEGORY_FILTER_MAP[category.id] || "all";

                return (
                  <motion.div
                    key={category.id}
                    className="min-w-[33.333%] px-3 relative"
                    initial={{ opacity: 0, y: 70 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -6, scale: 1.01 }}
                  >
                    <Link
                      to={`/products?category=${encodeURIComponent(filterCategory)}`}
                      className="card-category group block"
                    >
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                      </div>

                      <div className="absolute inset-0 flex flex-col justify-end p-6">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display font-bold text-xl text-primary-foreground">
                              {category.name}
                            </h3>
                            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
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

                      <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={next}
            className="absolute right-0 z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all bg-card shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => {
            const isActive = i === currentIndex;

            return (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className="relative h-3 w-8 rounded-full bg-border overflow-hidden"
              >
                <span
                  className={`absolute left-0 top-0 h-full bg-accent transition-[width] ${isActive ? "w-full" : "w-0"
                    }`}
                  style={{
                    transitionDuration: isActive ? "3000ms" : "0ms",
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
