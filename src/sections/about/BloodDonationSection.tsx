import { motion } from "framer-motion";
import { Droplet, MapPin, CalendarDays, Users } from "lucide-react";
import { donationEvents } from "@/data/products";

const BloodDonationSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-secondary/30 relative overflow-hidden">
            <div className="container-section relative z-10">
                {/* Heading */}
                <div className="text-center mb-12 space-y-3">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        CSR Initiatives
                    </span>
                    <h2 className="section-heading">
                        Blood Donation & <span className="gradient-text">Community Support</span>
                    </h2>
                    <p className="section-subheading max-w-2xl mx-auto">
                        Making a positive impact through regular CSR drives that support
                        healthcare and community welfare.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {donationEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="
                rounded-2xl bg-card border border-border overflow-hidden 
                shadow-sm hover:shadow-md hover:border-accent/70 
                hover:bg-secondary/30 transition-all
              "
                        >
                            {/* Image – no overlay, no zoom */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.description}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 space-y-3">
                                <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                                    <Droplet className="h-3 w-3" />
                                    Blood Donation Drive
                                </div>

                                <h3 className="font-display font-semibold text-lg text-foreground">
                                    {event.description}
                                </h3>

                                <div className="space-y-1 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <CalendarDays className="h-4 w-4" />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-sm font-medium text-accent mt-2">
                                    <Users className="h-4 w-4" />
                                    <span>
                                        {event.donors} {event.donors !== 20 ? "Donors" : "KM"}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BloodDonationSection;
