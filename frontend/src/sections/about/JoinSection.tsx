import { Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const JoinSection = () => {
    const googleFormLink = import.meta.env.VITE_GOOGLE_FORM_LINK; // Vite env

    return (
        <section className="py-20 lg:py-28 bg-secondary/30 relative overflow-hidden">
            {/* background gradient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.12),transparent_55%)]" />

            <motion.div
                className="container-section relative z-10 text-center max-w-4xl mx-auto space-y-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
            >
                <motion.span
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <Users className="h-4 w-4" />
                    Join Our Team
                </motion.span>

                <motion.h2
                    className="section-heading"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Become a Part of{" "}
                    <span className="gradient-text">NAAM Safety Community</span>
                </motion.h2>

                <motion.p
                    className="section-subheading max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    Are you a passionate safety professional looking to make a difference?
                    Join our expanding network and contribute to building safer workplaces,
                    communities, and environments.
                </motion.p>

                <motion.p
                    className="text-muted-foreground"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    Whether you're experienced in occupational safety, environmental health,
                    compliance, training, or risk assessment — we value your expertise.
                </motion.p>

                <motion.div
                    className="p-8 rounded-2xl bg-card border border-border shadow-lg space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <h3 className="text-xl font-display font-semibold text-foreground">
                        Ready to take the next step?
                    </h3>
                    <p className="text-muted-foreground">
                        Fill out a quick form to get started. Let’s grow together and elevate
                        safety standards.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => googleFormLink && window.open(googleFormLink, "_blank")}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors mt-4"
                    >
                        Join Now
                        <ArrowRight className="h-5 w-5" />
                    </motion.button>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default JoinSection;
