import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import OrderDetailsModal from "./OrderDetailModal";
import { adminFetchOrders } from "@/admin/adminApi";

export type Order = {
    id: string;
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
    total?: number;
    status?: string;
    createdAt?: string;
    items?: any[];
};

/* ================= STATUS BADGE ================= */

function StatusBadge({ status }: { status?: string }) {
    const base =
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium";

    switch (status) {
        case "completed":
            return (
                <span className={`${base} bg-green-500/10 text-green-600`}>
                    Completed
                </span>
            );
        case "processing":
            return (
                <span className={`${base} bg-blue-500/10 text-blue-600`}>
                    Processing
                </span>
            );
        case "cancelled":
            return (
                <span className={`${base} bg-red-500/10 text-red-600`}>
                    Cancelled
                </span>
            );
        default:
            return (
                <span className={`${base} bg-yellow-500/10 text-yellow-600`}>
                    Pending
                </span>
            );
    }
}

export default function OrdersTable() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                setLoading(true);

                const res = await adminFetchOrders({
                    page: 1,
                    perPage: 10,
                });

                if (active) {
                    setOrders(res.data || []);
                }
            } catch (err) {
                console.error("Failed to fetch orders", err);
                if (active) setOrders([]);
            } finally {
                if (active) setLoading(false);
            }
        })();

        return () => {
            active = false;
        };
    }, []);

    return (
        <>
            {/* ================= Desktop Table ================= */}

            <div className="hidden md:block bg-card rounded-xl border border-border shadow-sm overflow-x-auto">
                <table className="min-w-full table-auto">
                    <thead className="border-b border-border bg-muted/50 text-left">
                        <tr>
                            <th className="p-3 text-sm font-medium text-muted-foreground">
                                Customer
                            </th>
                            <th className="p-3 text-sm font-medium text-muted-foreground">
                                Total
                            </th>
                            <th className="p-3 text-sm font-medium text-muted-foreground">
                                Status
                            </th>
                            <th className="p-3 text-sm font-medium text-muted-foreground">
                                Date
                            </th>
                            <th className="p-3 text-sm font-medium text-muted-foreground">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="p-4 text-muted-foreground"
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : orders.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="p-4 text-muted-foreground"
                                >
                                    No orders found
                                </td>
                            </tr>
                        ) : (
                            orders.map((o) => (
                                <tr
                                    key={o.id}
                                    className="border-b border-border hover:bg-accent/5 transition-colors"
                                >
                                    <td className="p-3 font-medium text-foreground">
                                        {o.name ?? "-"}
                                    </td>

                                    <td className="p-3 text-foreground">
                                        ₹ {o.total ?? "-"}
                                    </td>

                                    <td className="p-3">
                                        <StatusBadge status={o.status} />
                                    </td>

                                    <td className="p-3 text-muted-foreground">
                                        {o.createdAt
                                            ? new Date(
                                                o.createdAt
                                            ).toLocaleString()
                                            : "-"}
                                    </td>

                                    <td className="p-3">
                                        <button
                                            onClick={() =>
                                                setSelectedOrder(o)
                                            }
                                            className="
                                                inline-flex items-center gap-2
                                                px-3 py-1.5 text-sm
                                                rounded
                                                border border-border
                                                text-accent
                                                hover:bg-accent/10
                                                transition
                                            "
                                        >
                                            <Eye size={16} />
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* ================= Mobile Cards ================= */}

            <div className="md:hidden space-y-3">
                {loading ? (
                    <div className="p-4 bg-card rounded-xl border border-border shadow-sm text-muted-foreground">
                        Loading...
                    </div>
                ) : orders.length === 0 ? (
                    <div className="p-4 bg-card rounded-xl border border-border shadow-sm text-muted-foreground">
                        No orders found
                    </div>
                ) : (
                    orders.map((o) => (
                        <div
                            key={o.id}
                            className="
                                bg-card text-foreground
                                rounded-xl border border-border
                                shadow-sm p-3 space-y-1
                            "
                        >
                            <div className="text-sm font-semibold">
                                {o.name ?? "-"}
                            </div>

                            <div className="text-sm">
                                Total: ₹ {o.total ?? "-"}
                            </div>

                            <StatusBadge status={o.status} />

                            <button
                                onClick={() => setSelectedOrder(o)}
                                className="
                                    mt-2 w-full
                                    inline-flex items-center justify-center gap-2
                                    px-3 py-2 text-sm
                                    rounded
                                    border border-border
                                    text-accent
                                    hover:bg-accent/10
                                    transition
                                "
                            >
                                <Eye size={16} />
                                View Order
                            </button>
                        </div>
                    ))
                )}
            </div>

            {/* ================= Details Modal ================= */}

            <OrderDetailsModal
                order={selectedOrder}
                onClose={() => setSelectedOrder(null)}
            />
        </>
    );
}
