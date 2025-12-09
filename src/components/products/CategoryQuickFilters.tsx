import { useState } from "react";
import type { Category } from "@/data/products";

// Import icons
import {
    Layers,
    Droplet,
    Flame,
    Lock,
    AlignVerticalSpaceAround,
    Cpu,
    Wrench,
    Lightbulb,
    Trash2,
    TrafficCone,
    BriefcaseMedical,
    Eye,
    Gauge,
    Fan,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

interface Props {
    categories: Category[];
    onSelectCategory: (value: string) => void;
}

const CATEGORY_FILTER_MAP: Record<string, string> = {
    mats: "Industrial Mats",
    hygiene: "Hygiene Products",
    "fire-safety": "Fire Safety",
    "lockout-tagout": "Lockout Tagout",
    ladders: "Safety Ladders",
    automation: "Automation",
    "safety-tools": "Safety Tools",
    lighting: "Lighting",
    "waste-management": "Waste Management",

    "traffic-safety": "Traffic Safety Products",
    "first-aid": "First Aid Center",
    "eye-wash-shower": "SS Eye Wash Shower",
    "gas-detector": "Online Gas Detector",
    "industrial-fans": "Industrial Fan Wireness",
};

// Icon mapping
const CATEGORY_ICONS: Record<string, JSX.Element> = {
    mats: <Layers className="h-4 w-4" />,
    hygiene: <Droplet className="h-4 w-4" />,
    "fire-safety": <Flame className="h-4 w-4" />,
    "lockout-tagout": <Lock className="h-4 w-4" />,
    ladders: <AlignVerticalSpaceAround className="h-4 w-4" />,
    automation: <Cpu className="h-4 w-4" />,
    "safety-tools": <Wrench className="h-4 w-4" />,
    lighting: <Lightbulb className="h-4 w-4" />,
    "waste-management": <Trash2 className="h-4 w-4" />,

    "traffic-safety": <TrafficCone className="h-4 w-4" />,
    "first-aid": <BriefcaseMedical className="h-4 w-4" />,
    "eye-wash-shower": <Eye className="h-4 w-4" />,
    "gas-detector": <Gauge className="h-4 w-4" />,
    "industrial-fans": <Fan className="h-4 w-4" />,
};

const CategoryQuickFilters = ({ categories, onSelectCategory }: Props) => {
    const [active, setActive] = useState("all");
    const [visibleStart, setVisibleStart] = useState(0);

    const handleSelect = (value: string) => {
        setActive(value);
        onSelectCategory(value);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const total = categories.length;
    const countToShow = Math.min(4, total || 0); // how many category chips to show at once

    const next = () => {
        if (!total) return;
        setVisibleStart((prev) => (prev + 1) % total);
    };

    const prev = () => {
        if (!total) return;
        setVisibleStart((prev) => (prev - 1 + total) % total);
    };

    // Build a circular window of categories
    const visibleCategories =
        total === 0
            ? []
            : Array.from({ length: countToShow }, (_, i) => {
                const index = (visibleStart + i) % total;
                return categories[index];
            });

    return (
        <section className="py-12 lg:py-20 bg-secondary/30">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center gap-3 justify-center">

                    {/* Left arrow */}
                    <button
                        type="button"
                        onClick={prev}
                        className="p-2 rounded-full border bg-card hover:bg-accent hover:text-accent-foreground transition-colors"
                        aria-label="Previous categories"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Chips */}
                    <div className="flex flex-wrap justify-center gap-3 flex-1">

                        {/* All chip */}
                        <button
                            onClick={() => handleSelect("all")}
                            className={`px-5 py-2.5 rounded-full border font-medium flex items-center gap-2 transition-all
                            ${active === "all"
                                    ? "bg-accent text-accent-foreground border-accent"
                                    : "bg-card border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                                }`}
                        >
                            All
                        </button>

                        {visibleCategories.map((category) => {
                            const filterValue =
                                CATEGORY_FILTER_MAP[category.id] ?? "all";
                            const isActive = active === filterValue;

                            return (
                                <button
                                    key={category.id}
                                    onClick={() => handleSelect(filterValue)}
                                    className={`px-5 py-2.5 rounded-full border font-medium flex items-center gap-2 transition-all
                                    ${isActive
                                            ? "bg-accent text-accent-foreground border-accent"
                                            : "bg-card border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                                        }`}
                                >
                                    {CATEGORY_ICONS[category.id]}
                                    <span className="whitespace-nowrap">
                                        {category.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right arrow */}
                    <button
                        type="button"
                        onClick={next}
                        className="p-2 rounded-full border bg-card hover:bg-accent hover:text-accent-foreground transition-colors"
                        aria-label="Next categories"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CategoryQuickFilters;
