import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { eventsImages } from "@/data/products";

const EventCards: React.FC = () => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const touchStartX = useRef<number | null>(null);
    const touchDeltaX = useRef<number>(0);

    const getItemsVisibleForWidth = (w: number) => {
        if (w <= 640) return 1;     // mobile
        if (w <= 1024) return 2;    // tablet
        return 3;                  // desktop
    };

    const [itemsVisible, setItemsVisible] = useState(() =>
        typeof window === "undefined"
            ? 3
            : getItemsVisibleForWidth(window.innerWidth)
    );

    const [currentIndex, setCurrentIndex] = useState(0);

    const totalCards = eventsImages.length;
    const maxIndex = Math.max(0, totalCards - itemsVisible);

    /* ------------------------------------------------------------------
       BASE SLIDER MATH (DO NOT BREAK THIS)
    ------------------------------------------------------------------ */
    const baseCardWidth = 100 / itemsVisible;

    /* ------------------------------------------------------------------
       VISUAL SCALING (your "20 on mobile / 150 on desktop" intention)
       Implemented SAFELY as breakpoint scaling
    ------------------------------------------------------------------ */
    const scaleFactor =
        itemsVisible === 3 ? 0.95 :   // mobile → slightly inset
            itemsVisible === 2 ? 0.75 :   // tablet
                0.6;                          // desktop → visually wider layout

    const cardWidthPercent = baseCardWidth * scaleFactor;

    /* Resize handling */
    useEffect(() => {
        let raf = 0;
        function onResize() {
            if (raf) cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const next = getItemsVisibleForWidth(window.innerWidth);
                setItemsVisible((prev) => (prev === next ? prev : next));
            });
        }
        onResize();
        window.addEventListener("resize", onResize);
        return () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    useEffect(() => {
        if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
    }, [currentIndex, maxIndex]);

    const next = () =>
        setCurrentIndex((p) => (p >= maxIndex ? 0 : p + 1));
    const prev = () =>
        setCurrentIndex((p) => (p <= 0 ? maxIndex : p - 1));

    /* Touch swipe */
    function onTouchStart(e: React.TouchEvent) {
        touchStartX.current = e.touches[0].clientX;
        touchDeltaX.current = 0;
    }
    function onTouchMove(e: React.TouchEvent) {
        if (!touchStartX.current) return;
        touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    }
    function onTouchEnd() {
        const threshold = 50;
        if (touchDeltaX.current > threshold) prev();
        else if (touchDeltaX.current < -threshold) next();
        touchStartX.current = null;
        touchDeltaX.current = 0;
    }

    return (
        <section className="py-10 lg:py-16 bg-background">
            <div className="container-section">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        Our Events
                    </span>
                    <h2 className="mt-3 section-heading">
                        Explore <span className="gradient-text">Recent Highlights</span>
                    </h2>
                </div>

                <div className="relative flex items-center">
                    {/* Prev */}
                    <button
                        onClick={prev}
                        className="absolute left-4 sm:left-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border bg-card shadow-md hover:bg-accent hover:text-accent-foreground transition"
                    >
                        <ChevronLeft />
                    </button>

                    <div
                        ref={containerRef}
                        className="overflow-hidden w-full px-4 sm:px-16"
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onTouchEnd}
                    >
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{
                                width: `${(totalCards * 100) / itemsVisible}%`,
                                transform: `translateX(-${currentIndex * cardWidthPercent}%)`,
                            }}
                        >
                            {eventsImages.map((image) => (
                                <article
                                    key={image.id}
                                    style={{
                                        minWidth: `${cardWidthPercent}%`,
                                        maxWidth: `${cardWidthPercent}%`,
                                    }}
                                >
                                    <div className="px-3">
                                        <div className="relative rounded-2xl overflow-hidden bg-card border shadow-md group aspect-[16/9] w-full">
                                            <img
                                                src={image.src}
                                                alt={image.alt}
                                                className="w-full h-full object-cover transition-all duration-700
                        group-hover:scale-105 group-hover:blur-sm"
                                            />

                                            {/* Overlay */}
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/20" />
                                                <div className="relative z-10 p-4 text-center text-white flex flex-col justify-end h-full">
                                                    <h3 className="font-semibold text-base sm:text-lg">
                                                        {image.title}
                                                    </h3>
                                                    <p className="mt-2 text-xs sm:text-sm line-clamp-3">
                                                        {image.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Next */}
                    <button
                        onClick={next}
                        className="absolute right-4 sm:right-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border bg-card shadow-md hover:bg-accent hover:text-accent-foreground transition"
                    >
                        <ChevronRight />
                    </button>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                    {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`h-2.5 rounded-full transition-all ${i === currentIndex
                                ? "w-6 bg-accent"
                                : "w-2.5 bg-muted-foreground/40"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventCards;
