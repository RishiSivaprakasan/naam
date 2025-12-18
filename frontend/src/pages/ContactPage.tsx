import Layout from '@/components/Layout';
import Contact from '@/components/Contact';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { contactInfo } from '@/data/products';
import { motion } from "framer-motion";

const ContactPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              Contact Us
            </motion.span>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Get In <span className="text-accent">Touch</span>
            </motion.h1>
            <motion.p
              className="text-lg text-primary-foreground/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              Have questions about our products? Need a custom quote? Our team is here to help.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-section">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 relative z-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {/* Call Us */}
            <motion.a
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              href={`tel:${contactInfo.phone}`}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl hover:border-accent transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Phone className="h-7 w-7 text-accent group-hover:text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Call Us</h3>
              <p className="text-muted-foreground">{contactInfo.phone}</p>
            </motion.a>

            {/* Email Us */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl hover:border-accent transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Mail className="h-7 w-7 text-accent group-hover:text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                Email Us
              </h3>

              <div className="flex flex-col gap-1">
                {contactInfo.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Visit Us */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <MapPin className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Visit Us</h3>
              <p className="text-muted-foreground">{contactInfo.address}</p>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Clock className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                Business Hours
              </h3>
              <p className="text-muted-foreground">{contactInfo.hours}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section (wrap in subtle fade-in) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <Contact />
      </motion.div>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container-section">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                FAQ
              </span>
              <h2 className="section-heading">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "What is your delivery timeline?",
                  answer:
                    "Standard delivery takes 5-7 business days for most products. For urgent requirements, we offer express delivery options. Contact us for specific timelines based on your location and order size.",
                },
                {
                  question: "Do you offer bulk discounts?",
                  answer:
                    "Yes, we offer competitive pricing for bulk orders. The discount depends on the order quantity and product type. Please contact our sales team for a customized quote.",
                },
                {
                  question: "What is your warranty policy?",
                  answer:
                    "All our products come with manufacturer warranty. The warranty period varies by product category. Please refer to individual product specifications or contact us for details.",
                },
                {
                  question: "Do you provide installation support?",
                  answer:
                    "Yes, we provide installation guidance for all our products. For complex installations, we can arrange for professional installation services at an additional cost.",
                },
                {
                  question: "How can I track my order?",
                  answer:
                    "Once your order is shipped, you'll receive a tracking number via email and SMS. You can use this to track your shipment in real-time through our logistics partner's website.",
                },
              ].map((faq, index) => (
                <motion.details
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-accent transition-colors"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-display font-semibold text-foreground pr-4">
                      {faq.question}
                    </h3>
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 group-open:bg-accent transition-colors">
                      <MessageSquare className="h-4 w-4 text-muted-foreground group-open:text-accent-foreground" />
                    </div>
                  </summary>
                  <p className="mt-4 text-muted-foreground">{faq.answer}</p>
                </motion.details>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
