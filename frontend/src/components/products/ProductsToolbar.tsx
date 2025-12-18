import React, { useEffect, useState, useRef } from "react";
import { Search, X } from "lucide-react";

interface Props {
    searchQuery: string;
    onSearchChange: (v: string) => void;
}

const DEBOUNCE_MS = 300;

const ProductsToolbar = ({ searchQuery, onSearchChange }: Props) => {
    // Local input state so we can debounce updates to parent
    const [value, setValue] = useState<string>(searchQuery ?? "");
    const timerRef = useRef<number | null>(null);

    // Keep local value in sync when parent searchQuery changes externally
    useEffect(() => {
        setValue(searchQuery ?? "");
    }, [searchQuery]);

    // Debounce updates to onSearchChange
    useEffect(() => {
        // Clear previous timer
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        // Schedule new update
        timerRef.current = window.setTimeout(() => {
            onSearchChange(value);
            timerRef.current = null;
        }, DEBOUNCE_MS);

        return () => {
            if (timerRef.current) {
                window.clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [value, onSearchChange]);

    // Immediate apply (e.g., on Enter) — call parent synchronously
    const applyNow = (v: string) => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        setValue(v);
        onSearchChange(v);
    };

    // Clear input (immediately)
    const clear = () => applyNow("");

    return (
        <div className="flex flex-col gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                    aria-label="Search products"
                    type="text"
                    placeholder="Search products..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            applyNow((e.target as HTMLInputElement).value);
                        } else if (e.key === "Escape") {
                            e.preventDefault();
                            clear();
                        }
                    }}
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
                {value ? (
                    <button
                        type="button"
                        onClick={clear}
                        aria-label="Clear search"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-5 w-5" />
                    </button>
                ) : null}
            </div>
        </div>
    );
};

export default React.memo(ProductsToolbar);
