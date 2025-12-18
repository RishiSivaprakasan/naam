import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Category, Product } from "@/data/products";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchCategories, fetchPublicProducts } from "@/lib/api";

interface Props {
    categories?: Category[];
    onSelectCategory: (value: string, items?: Product[], total?: number) => void;
    scrollToTopOnSelect?: boolean;
    productsPerCategoryFetch?: number;
}

export default function CategoryQuickFilters({
    categories: categoriesProp,
    onSelectCategory,
    productsPerCategoryFetch = 12,
    scrollToTopOnSelect = false,
}: Props) {
    const navigate = useNavigate();
    const location = useLocation();

    const [categories, setCategories] = useState<Category[]>(categoriesProp ?? []);
    const [loading, setLoading] = useState(!categoriesProp);
    const [error, setError] = useState<string | null>(null);
    const [active, setActive] = useState<string>("all");

    // index for rotating categories (EXCLUDES "All")
    const [visibleStart, setVisibleStart] = useState(0);

    // number of categories to show (EXCLUDES "All")
    const [countToShow, setCountToShow] = useState(1);

    /* ------------------------------------------------------------------
       RESPONSIVE COUNTS
       Mobile:   All + 1 category
       Tablet:   All + 3 categories
       Desktop:  All + 5 categories
    ------------------------------------------------------------------ */
    useEffect(() => {
        function onResize() {
            const w = window.innerWidth;
            if (w < 640) setCountToShow(1);
            else if (w < 1024) setCountToShow(3);
            else setCountToShow(5);
        }
        onResize();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    /* ------------------------------------------------------------------
       LOAD CATEGORIES
    ------------------------------------------------------------------ */
    const loadCategories = useCallback(async () => {
        if (categoriesProp && categoriesProp.length > 0) {
            setCategories(categoriesProp);
            setLoading(false);
            setError(null);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res: any = await fetchCategories();
            const list: Category[] = Array.isArray(res)
                ? res
                : Array.isArray(res?.items)
                    ? res.items
                    : [];
            setCategories(list);
        } catch (err: any) {
            console.error("fetchCategories:", err);
            setError(err?.message ?? "Failed to load categories");
        } finally {
            setLoading(false);
        }
    }, [categoriesProp]);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

    const total = categories.length;

    // clamp visibleStart
    useEffect(() => {
        if (total === 0) {
            setVisibleStart(0);
            return;
        }
        setVisibleStart((s) => (s < 0 || s >= total ? 0 : s));
    }, [total, countToShow]);

    /* ------------------------------------------------------------------
       URL → INITIAL CATEGORY SYNC
    ------------------------------------------------------------------ */
    useEffect(() => {
        let mounted = true;
        const params = new URLSearchParams(location.search);
        const cat = params.get("category") ?? "all";
        setActive(cat);

        (async () => {
            try {
                const res: any = await fetchPublicProducts({
                    category: cat === "all" ? undefined : cat,
                    page: 1,
                    perPage: productsPerCategoryFetch,
                });

                const items: Product[] = Array.isArray(res)
                    ? res
                    : Array.isArray(res?.items)
                        ? res.items
                        : [];

                const totalItems =
                    typeof res?.total === "number" ? res.total : items.length;

                if (mounted) onSelectCategory(cat, items, totalItems);
            } catch (err) {
                console.error("Initial fetch error:", err);
                if (mounted) onSelectCategory(cat, [], 0);
            }
        })();

        return () => {
            mounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.search]);

    /* ------------------------------------------------------------------
       CAROUSEL LOGIC
    ------------------------------------------------------------------ */
    const visibleCategories =
        total === 0
            ? []
            : Array.from(
                { length: Math.min(countToShow, total) },
                (_, i) => categories[(visibleStart + i) % total]
            );

    const next = () => {
        if (total === 0) return;
        setVisibleStart((p) => (p + 1) % total);
    };

    const prev = () => {
        if (total === 0) return;
        setVisibleStart((p) => (p - 1 + total) % total);
    };

    const fetchProductsForCategory = async (id: string) => {
        try {
            const res: any = await fetchPublicProducts({
                category: id === "all" ? undefined : id,
                page: 1,
                perPage: productsPerCategoryFetch,
            });

            const items: Product[] = Array.isArray(res)
                ? res
                : Array.isArray(res?.items)
                    ? res.items
                    : [];

            const totalItems =
                typeof res?.total === "number" ? res.total : items.length;

            return { items, total: totalItems };
        } catch (err) {
            console.error("fetchPublicProducts:", err);
            return { items: [], total: 0 };
        }
    };

    const handleSelect = async (id: string) => {
        setActive(id);

        if (scrollToTopOnSelect) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        const params = new URLSearchParams(location.search);
        if (id === "all") params.delete("category");
        else params.set("category", id);
        params.delete("page");

        navigate(`/products?${params.toString()}`);

        const { items, total } = await fetchProductsForCategory(id);
        onSelectCategory(id, items, total);
    };

    /* ------------------------------------------------------------------
       SWIPE HANDLING (POINTER EVENTS)
    ------------------------------------------------------------------ */
    const containerRef = useRef<HTMLDivElement | null>(null);
    const pointerIdRef = useRef<number | null>(null);
    const startXRef = useRef<number | null>(null);
    const deltaXRef = useRef(0);
    const isDraggingRef = useRef(false);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        function onPointerDown(e: PointerEvent) {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            pointerIdRef.current = e.pointerId;
            isDraggingRef.current = true;
            startXRef.current = e.clientX;
            deltaXRef.current = 0;
        }

        function onPointerMove(e: PointerEvent) {
            if (!isDraggingRef.current || pointerIdRef.current !== e.pointerId)
                return;
            deltaXRef.current = e.clientX - (startXRef.current ?? e.clientX);
        }

        function onPointerUp(e: PointerEvent) {
            if (!isDraggingRef.current || pointerIdRef.current !== e.pointerId)
                return;

            isDraggingRef.current = false;
            const delta = deltaXRef.current;
            const cardWidth = el.clientWidth / Math.max(1, countToShow);
            const threshold = cardWidth / 3;

            if (delta > threshold) prev();
            else if (delta < -threshold) next();

            pointerIdRef.current = null;
            startXRef.current = null;
            deltaXRef.current = 0;
        }

        el.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);

        return () => {
            el.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("pointercancel", onPointerUp);
        };
    }, [countToShow, next, prev]);

    /* ------------------------------------------------------------------
       RENDER
    ------------------------------------------------------------------ */
    return (
        <section className="py-6 lg:py-10 bg-secondary/30">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between gap-3">
                    <button
                        onClick={prev}
                        disabled={loading || !!error || total === 0}
                        className="p-2 rounded-full border bg-card hover:bg-accent hover:text-white transition disabled:opacity-40"
                        aria-label="Previous categories"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    <div className="flex-1 overflow-hidden" ref={containerRef}>
                        <div className="flex items-center justify-center gap-2 sm:gap-3 no-scrollbar select-none">
                            <button
                                onClick={() => handleSelect("all")}
                                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-sm sm:text-base font-medium transition
                                ${active === "all"
                                        ? "bg-accent text-accent-foreground border-accent"
                                        : "bg-card border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                                    }`}
                                aria-pressed={active === "all"}
                            >
                                All
                            </button>

                            {!loading &&
                                !error &&
                                visibleCategories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() =>
                                            handleSelect(String(cat.id))
                                        }
                                        className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-sm sm:text-base font-medium transition
                                        ${active === String(cat.id)
                                                ? "bg-accent text-accent-foreground border-accent"
                                                : "bg-card border-border hover:border-accent hover:bg-accent hover:text-accent-foreground"
                                            }`}
                                        aria-pressed={
                                            active === String(cat.id)
                                        }
                                    >
                                        <span className="block max-w-[140px] truncate">
                                            {cat.name}
                                        </span>
                                    </button>
                                ))}
                        </div>
                    </div>

                    <button
                        onClick={next}
                        disabled={loading || !!error || total === 0}
                        className="p-2 rounded-full border bg-card hover:bg-accent hover:text-white transition disabled:opacity-40"
                        aria-label="Next categories"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
