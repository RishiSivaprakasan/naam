import Layout from '@/components/Layout';
import Contact from '@/components/Contact';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { contactInfo } from '@/data/products';

const ContactPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        <div className="container-section relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Get In <span className="text-accent">Touch</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Have questions about our products? Need a custom quote? Our team is here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-section">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 relative z-20">
            <a
              href={`tel:${contactInfo.phone}`}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl hover:border-accent transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Phone className="h-7 w-7 text-accent group-hover:text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Call Us</h3>
              <p className="text-muted-foreground">{contactInfo.phone}</p>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="p-6 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl hover:border-accent transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Mail className="h-7 w-7 text-accent group-hover:text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Email Us</h3>
              <p className="text-muted-foreground">{contactInfo.email}</p>
            </a>

            <div className="p-6 rounded-2xl bg-card border border-border shadow-lg">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <MapPin className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Visit Us</h3>
              <p className="text-muted-foreground">{contactInfo.address}</p>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border shadow-lg">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Clock className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">Business Hours</h3>
              <p className="text-muted-foreground">{contactInfo.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <Contact />

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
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
                  answer: "Standard delivery takes 5-7 business days for most products. For urgent requirements, we offer express delivery options. Contact us for specific timelines based on your location and order size."
                },
                {
                  question: "Do you offer bulk discounts?",
                  answer: "Yes, we offer competitive pricing for bulk orders. The discount depends on the order quantity and product type. Please contact our sales team for a customized quote."
                },
                {
                  question: "What is your warranty policy?",
                  answer: "All our products come with manufacturer warranty. The warranty period varies by product category. Please refer to individual product specifications or contact us for details."
                },
                {
                  question: "Do you provide installation support?",
                  answer: "Yes, we provide installation guidance for all our products. For complex installations, we can arrange for professional installation services at an additional cost."
                },
                {
                  question: "How can I track my order?",
                  answer: "Once your order is shipped, you'll receive a tracking number via email and SMS. You can use this to track your shipment in real-time through our logistics partner's website."
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-accent transition-colors"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-display font-semibold text-foreground pr-4">{faq.question}</h3>
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 group-open:bg-accent transition-colors">
                      <MessageSquare className="h-4 w-4 text-muted-foreground group-open:text-accent-foreground" />
                    </div>
                  </summary>
                  <p className="mt-4 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
