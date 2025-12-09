import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/data/products";

const CARDS_VISIBLE = 4;

const EventCards = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const totalSlides = galleryImages.length - CARDS_VISIBLE;

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev < totalSlides ? prev + 1 : prev));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    return (
        <section className="py-20 lg:py-28 bg-background relative">
            <div className="container-section">

                {/* Title */}
                <div className="text-center mb-12 space-y-3">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        Our Events
                    </span>
                    <h2 className="section-heading">
                        Explore <span className="gradient-text">Recent Highlights</span>
                    </h2>
                </div>

                <div className="relative flex items-center">

                    {/* Left Button */}
                    <button
                        onClick={prevSlide}
                        disabled={currentIndex === 0}
                        className="hidden md:flex absolute left-0 z-10 w-12 h-12 rounded-full bg-card border border-border shadow-md 
            items-center justify-center hover:bg-accent hover:text-accent-foreground transition disabled:opacity-40"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </button>

                    {/* Slider Track */}
                    <div className="overflow-hidden w-full px-14">
                        <div
                            className="flex gap-6 transition-transform duration-500"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / CARDS_VISIBLE)}%)`,
                            }}
                        >
                            {galleryImages.map((image) => (
                                <div
                                    key={image.id}
                                    className="w-[25%] flex-shrink-0 rounded-2xl overflow-hidden bg-card border border-border shadow-lg hover:shadow-xl transition-all group"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                                            <h3 className="text-sm font-display font-semibold text-white">
                                                {image.title}
                                            </h3>
                                            <p className="text-xs text-gray-300 line-clamp-2">
                                                {image.description}
                                            </p>
                                            <span className="text-[11px] text-accent font-semibold">{image.date}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Button */}
                    <button
                        onClick={nextSlide}
                        disabled={currentIndex === totalSlides}
                        className="hidden md:flex absolute right-0 z-10 w-12 h-12 rounded-full bg-card border border-border shadow-md 
            items-center justify-center hover:bg-accent hover:text-accent-foreground transition disabled:opacity-40"
                    >
                        <ChevronRight className="h-6 w-6" />
                    </button>
                </div>

                {/* Indicators */}
                <div className="flex justify-center mt-6 gap-2">
                    {Array.from({ length: totalSlides + 1 }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2.5 rounded-full transition-all ${index === currentIndex ? "w-6 bg-accent" : "w-2.5 bg-border"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventCards;
