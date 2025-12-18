import React, { useEffect, useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";
import OrdersTable, {
    Order,
} from "@/admin/components/orders/OrdersTable";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PER_PAGE = 10;

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    /* ================= LOAD ================= */

    async function load() {
        setLoading(true);
        try {
            const res = await apiFetch(
                `/api/orders?page=${page}&perPage=${PER_PAGE}`,
                { method: "GET" },
                { auth: true }
            ).catch(() => null);

            if (res?.items) {
                setOrders(res.items);
                setTotalPages(res.totalPages ?? 1);
            } else if (Array.isArray(res)) {
                setOrders(res);
                setTotalPages(1);
            } else {
                setOrders([]);
                setTotalPages(1);
            }
        } catch {
            setOrders([]);
            setTotalPages(1);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, [page]);

    /* ================= SEARCH (CLIENT SIDE) ================= */

    const filteredOrders = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return orders;

        return orders.filter((o) => {
            const id = String(o.id).toLowerCase();
            const customer = o.name?.toLowerCase() ?? "";
            const status = o.status?.toLowerCase() ?? "";

            return (
                id.includes(q) ||
                customer.includes(q) ||
                status.includes(q)
            );
        });
    }, [orders, search]);

    return (
        <div className="p-4">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <h1 className="text-xl sm:text-2xl font-semibold text-foreground">
                    Orders
                </h1>
            </div>

            {/* Search */}
            <div className="mb-4">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    placeholder="Search by order, customer, or status..."
                    className="
                        w-full sm:max-w-sm
                        rounded px-3 py-2 text-sm
                        bg-background text-foreground
                        border border-border
                        placeholder:text-muted-foreground
                        focus:outline-none focus:ring-2 focus:ring-accent
                    "
                />
            </div>

            {/* Table */}
            <OrdersTable />

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-6">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="
                            p-2 rounded
                            border border-border
                            bg-background text-foreground
                            disabled:opacity-50
                        "
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <span className="text-sm text-muted-foreground">
                        Page{" "}
                        <strong className="text-foreground">{page}</strong>{" "}
                        of{" "}
                        <strong className="text-foreground">
                            {totalPages}
                        </strong>
                    </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() =>
                            setPage((p) =>
                                Math.min(totalPages, p + 1)
                            )
                        }
                        className="
                            p-2 rounded
                            border border-border
                            bg-background text-foreground
                            disabled:opacity-50
                        "
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}
