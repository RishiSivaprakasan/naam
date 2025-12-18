import { useEffect, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

const timelineEvents = [
    {
        date: "December 30, 2020",
        title: "Founded",
        description:
            "NAAM Industrial Solutions was established, marking the beginning of a journey toward excellence in industrial safety solutions.",
    },
    {
        date: "July 2023",
        title: "Warehouse Inauguration",
        description:
            "Opened our state-of-the-art warehouse, boosting storage and improving delivery timelines across India.",
    },
    {
        date: "September 2023",
        title: "First Certified Training Program (CTP)",
        description:
            "Launched our first CTP to empower safety professionals with industry-leading training.",
    },
    {
        date: "2024",
        title: "NAAM Safety Professional Association Groups",
        description:
            "Formed dedicated groups to build a strong safety community and raise industrial standards.",
    },
];

const AboutTimelineSection = () => {
    const timelineRef = useRef<HTMLDivElement | null>(null);
    const [lineProgress, setLineProgress] = useState(0); // 0–100%

    useEffect(() => {
        const handleScroll = () => {
            if (!timelineRef.current) return;

            const rect = timelineRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top > windowHeight) {
                setLineProgress(0);
                return;
            }
            if (rect.bottom < 0) {
                setLineProgress(100);
                return;
            }

            const visibleTop = Math.max(0, windowHeight - rect.top);
            const totalScrollDistance = rect.height + windowHeight;
            const progress = Math.min(
                100,
                Math.max(0, (visibleTop / totalScrollDistance) * 120)
            );

            setLineProgress(progress);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    return (
        <section className="py-20 lg:py-32 bg-background">
            <div className="container-section">
                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        Our Journey
                    </span>
                    <h2 className="section-heading">
                        Milestones in <span className="gradient-text">NAAM&apos;s Growth</span>
                    </h2>
                    <p className="section-subheading">
                        A timeline of progression and innovation shaping our identity.
                    </p>
                </div>

                {/* Timeline Container */}
                <div
                    ref={timelineRef}
                    className="relative max-w-5xl mx-auto md:pl-0 pl-10"
                >
                    {/* Desktop center line (background) */}
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-[2px] h-full bg-border rounded-full" />

                    {/* Desktop animated orange line */}
                    <div
                        className="hidden md:block absolute left-1/2 -translate-x-1/2 w-[3px] bg-accent rounded-full origin-top transition-[height] duration-150"
                        style={{ height: `${lineProgress}%` }}
                    />

                    {/* Mobile fixed left line */}
                    <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-accent/60 rounded-full" />

                    <div className="space-y-12">
                        {timelineEvents.map((event, index) => {
                            const isLeft = index % 2 === 0;

                            return (
                                <motion.div
                                    key={index}
                                    className="relative flex md:items-center"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.5, delay: index * 0.12 }}
                                >
                                    {/* Desktop center dot */}
                                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                                        <div className="w-5 h-5 rounded-full bg-background border-2 border-accent shadow-[0_0_0_4px_rgba(249,115,22,0.35)]" />
                                    </div>

                                    {/* Mobile left dot (per card) */}
                                    <div className="md:hidden absolute left-4 top-8 -translate-x-1/2 z-10">
                                        <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_0_3px_rgba(249,115,22,0.35)]" />
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`
                      w-full md:w-1/2 p-6 rounded-2xl bg-card/95 border border-border shadow-lg backdrop-blur
                      ${isLeft
                                                ? "md:pr-24 md:-translate-x-10"
                                                : "md:pl-24 md:translate-x-10 md:ml-auto"
                                            }
                    `}
                                    >
                                        <div className="space-y-3">
                                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                                <CalendarDays className="h-4 w-4" />
                                                {event.date}
                                            </span>
                                            <h3 className="font-display font-semibold text-lg text-foreground">
                                                {event.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutTimelineSection;
