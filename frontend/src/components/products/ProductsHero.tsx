import { motion } from "framer-motion";

const ProductsHero = () => {
    return (
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />

            <motion.div
                className="container-section relative z-10 text-center max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
            >
                <motion.span
                    className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    Our Products
                </motion.span>

                <motion.h1
                    className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Explore Our <span className="text-accent">Product Range</span>
                </motion.h1>

                <motion.p
                    className="text-lg text-primary-foreground/80 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.6 }}
                >
                    Industrial safety, hygiene, automation and more — built to ensure the highest workplace protection standards.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default ProductsHero;
