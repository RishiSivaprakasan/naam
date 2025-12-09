import Layout from '@/components/Layout';
import {
  CheckCircle,
  Target,
  Eye,
  Award,
  Users,
  Globe,
  Shield,
  Truck,
} from 'lucide-react';
import Stats from '@/components/Stats';
import AboutTimelineSection from '@/sections/about/AboutTimelineSection';
import JoinSection from '@/sections/about/JoinSection';
import EventCards from '@/sections/about/EventCards';
import ProductsServicesSection from '@/sections/about/ProductServicesSection';
import { motion } from 'framer-motion';
import BloodDonationSection from '@/sections/about/BloodDonationSection';
import ProgramsSection from '@/sections/about/ProgramsSection';

const features = [
  'Premium quality industrial products',
  '15+ years of industry experience',
  'ISO certified manufacturing',
  'Pan-India delivery network',
  'Expert technical consultation',
  'After-sales support & warranty',
];

const values = [
  {
    icon: Shield,
    title: 'Safety First',
    description:
      'We prioritize safety in every product we deliver, ensuring compliance with international standards.',
  },
  {
    icon: Award,
    title: 'Quality Excellence',
    description:
      'ISO certified products that meet the highest quality benchmarks in the industry.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description:
      'Building lasting relationships through exceptional service and support.',
  },
  {
    icon: Globe,
    title: 'Pan-India Reach',
    description:
      'Serving clients across India with our extensive distribution network.',
  },
  {
    icon: Truck,
    title: 'Timely Delivery',
    description:
      'Efficient logistics ensuring your orders reach you when you need them.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description:
      'Continuously evolving our product range to meet modern industrial needs.',
  },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Your Trusted Partner in{' '}
              <span className="text-accent">Industrial Safety</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              NAAM HSE India is a leading supplier of industrial safety,
              hygiene, and automation products. We are committed to providing
              high-quality solutions that meet international standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4">
                <h2 className="section-heading">
                  Who We <span className="gradient-text">Are</span>
                </h2>
                <p className="section-subheading">
                  Founded with a vision to make workplaces safer, NAAM HSE
                  India has grown to become one of the most trusted names in
                  industrial safety solutions. With over 15 years of
                  experience, we understand the unique challenges faced by
                  industries across sectors.
                </p>
                <p className="text-muted-foreground">
                  Our comprehensive product range includes hygiene products,
                  non-sparking tools, safety ladders, metal detectors,
                  industrial bins, flameproof lighting, lockout tagout
                  systems, floor mats, and fire safety equipment. Each
                  product is carefully selected to meet stringent quality and
                  safety standards.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Values Cards */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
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
                  </div>
                  <div className="p-6 rounded-2xl bg-primary text-primary-foreground shadow-lg">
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
                  </div>
                </div>
                <div className="space-y-6 mt-12">
                  <div className="p-6 rounded-2xl bg-accent text-accent-foreground shadow-lg">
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
                  </div>
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
                    <div className="text-4xl font-display font-bold text-accent mb-2">
                      15+
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Years of excellence in industrial safety solutions
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container-section">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
              Our Core Values
            </span>
            <h2 className="section-heading">
              What Drives <span className="gradient-text">Us Forward</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.04 }}     // <-- scale on hover
                transition={{ type: "spring", stiffness: 260, damping: 20 }} // smooth spring
                className="p-6 rounded-2xl bg-card border border-border hover:border-accent hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <value.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Other sections (they already look good – you can animate inside those components if needed) */}
      <ProductsServicesSection />
      <AboutTimelineSection />
      <Stats />
      <EventCards />
      <BloodDonationSection />
      <ProgramsSection />
      <JoinSection />
    </Layout>
  );
};

export default AboutPage;
