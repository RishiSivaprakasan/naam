import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Product } from "@/data/products";

export default function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            try {
                const data = await apiFetch<Product[]>("/products");
                if (!cancelled) setProducts(Array.isArray(data) ? data : []);
            } catch (err: any) {
                if (!cancelled) setError(err?.message ?? "Failed to load products");
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true; };
    }, []);

    return { products, loading, error };
}