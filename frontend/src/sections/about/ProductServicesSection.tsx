import { motion } from "framer-motion";

const ProductsServicesSection = () => {
    const productservice = [
        { title: "Fire Safety Trainings", description: "Chemical Safety, Mock and Evacuation Drills", icon: "🔥" },
        { title: "Security Products", description: "Face Recognition Attendance", icon: "🔒" },
        { title: "Environmental Products", description: "Dustbins, Entry Mats", icon: "🌱" },
        { title: "Material Handling Equipment", description: "Professional grade equipment", icon: "🏗️" },
        { title: "FRP Ladders", description: "Durable and safe access solutions", icon: "🪜" },
        { title: "Traffic Safety Products", description: "Comprehensive traffic management", icon: "🚦" },
        { title: "Industrial Water Tanks", description: "Reliable storage solutions", icon: "💧" },
        { title: "Health Center Furniture", description: "Professional medical furniture", icon: "🏥" },
        { title: "Industrial Tapes and Adhesives", description: "High-performance bonding solutions", icon: "🔧" },
        { title: "Industrial Coatings", description: "Specialized protective coatings", icon: "🎨" },
    ];

    return (
        <section className="py-20 lg:py-28 bg-background">
            <div className="container-section">
                <h2 className="section-heading text-center mb-12">
                    Our <span className="gradient-text">Products & Services</span>
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {productservice.map((product, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-2xl bg-card border border-border text-center shadow-md hover:shadow-xl transition-all"
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.12)" }}
                        >
                            <div className="text-4xl mb-4">{product.icon}</div>
                            <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                                {product.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">{product.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsServicesSection;
