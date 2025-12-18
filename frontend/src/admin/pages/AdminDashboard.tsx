import React, { useEffect, useState } from "react";
import { fetchProducts, fetchCategories, apiFetch } from "@/lib/api";

export default function AdminDashboard() {
    const [stats, setStats] = useState({ products: 0, categories: 0, orders: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const p = await fetchProducts({ perPage: 1, auth: true }).catch(() => null);
                const c = await fetchCategories().catch(async () => {
                    return await apiFetch("/api/categories", { method: "GET" }, { auth: true }).catch(() => null);
                });
                const o = await apiFetch("/api/orders", { method: "GET" }, { auth: true }).catch(() => null);

                const countProducts =
                    Array.isArray(p) ? p.length : p && (p.items || p.data) ? (p.items?.length ?? p.data?.length ?? 0) : 0;
                const countCategories =
                    Array.isArray(c) ? c.length : c && (c.items || c.data) ? (c.items?.length ?? c.data?.length ?? 0) : 0;
                const countOrders =
                    Array.isArray(o) ? o.length : o && (o.items || o.data) ? (o.items?.length ?? o.data?.length ?? 0) : 0;

                if (mounted) setStats({ products: countProducts, categories: countCategories, orders: countOrders });
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-semibold mb-4 text-foreground">Dashboard</h1>

            {loading ? (
                <div className="text-muted-foreground">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <StatCard label="Products" value={stats.products} />
                    <StatCard label="Categories" value={stats.categories} />
                    <StatCard label="Orders" value={stats.orders} />
                </div>
            )}
        </div>
    );
}

function StatCard({ label, value }: { label: string; value: number }) {
    return (
        <div className="p-4 rounded-lg bg-card border border-border shadow-sm">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="text-2xl font-bold text-foreground">{value}</div>
        </div>
    );
}
