import { CheckCircle, Target, Eye, Award } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  "Premium quality industrial products",
  "15+ years of industry experience",
  "ISO certified manufacturing",
  "Pan-India delivery network",
  "Expert technical consultation",
  "After-sales support & warranty",
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-4">
              <motion.span
                className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                About NAAM HSE India
              </motion.span>
              <motion.h2
                className="section-heading"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Your Trusted Partner in{" "}
                <span className="gradient-text">Industrial Safety</span>
              </motion.h2>
              <motion.p
                className="section-subheading"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                NAAM HSE India is a leading supplier of industrial safety,
                hygiene, and automation products. We are committed to providing
                high-quality solutions that meet international standards and
                ensure workplace safety across industries.
              </motion.p>
            </div>

            {/* Features grid with stagger */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.08 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
            >
              Learn More About Us
            </motion.button>
          </motion.div>

          {/* Right Content - Values Cards */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.12 }}
            >
              <div className="space-y-6">
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Target className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    Our Mission
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    To provide innovative safety solutions that protect lives
                    and enhance workplace efficiency.
                  </p>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="p-6 rounded-2xl bg-primary text-primary-foreground shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4">
                    <Award className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    Quality First
                  </h3>
                  <p className="text-sm text-primary-foreground/70">
                    ISO certified products meeting international safety
                    standards.
                  </p>
                </motion.div>
              </div>

              <div className="space-y-6 mt-12">
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="p-6 rounded-2xl bg-accent text-accent-foreground shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent-foreground/20 flex items-center justify-center mb-4">
                    <Eye className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    Our Vision
                  </h3>
                  <p className="text-sm text-accent-foreground/80">
                    To become India&apos;s most trusted industrial safety
                    partner.
                  </p>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl font-display font-bold text-accent mb-2">
                    15+
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Years of excellence in industrial safety solutions
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
