import React, { useEffect, useState } from "react";
import { adminUpdateOrderStatus } from "@/admin/adminApi";
import { useToast } from "@/hooks/use-toast";
import {
    Save,
    X,
    User,
    IndianRupee,
    Mail,
    Phone,
    Package,
    Calendar,
    ClipboardList,
} from "lucide-react";

const STATUS_OPTIONS = ["pending", "processing", "completed"];

export default function OrderDetailsModal({
    order,
    onClose,
}: {
    order: any | null;
    onClose: () => void;
}) {
    const { toast } = useToast();

    const [status, setStatus] = useState("pending");
    const [saving, setSaving] = useState(false);

    /* ================= PREFILL ================= */

    useEffect(() => {
        if (order?.status) setStatus(order.status);
    }, [order]);

    if (!order) return null;

    /* ================= SAVE ================= */

    async function saveStatus() {
        if (saving) return;

        setSaving(true);
        try {
            await adminUpdateOrderStatus(order.id, status);

            toast({
                title: "Order updated",
                description: `Status changed to ${status}`,
            });

            onClose();
        } catch (err: any) {
            toast({
                title: "Update failed",
                description: err?.message || "Failed to update order",
                variant: "destructive",
            });
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={saving ? undefined : onClose}
            />

            {/* Modal */}
            <div
                className="
                    relative w-full max-w-lg
                    bg-card text-foreground
                    rounded-xl border border-border
                    shadow-lg p-6 space-y-4
                    animate-in fade-in zoom-in duration-200
                "
            >
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <ClipboardList size={18} />
                        Order Details
                    </h2>

                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="p-1 rounded hover:bg-muted transition disabled:opacity-60"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Customer Info */}
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <User size={16} />
                        <span>
                            Customer:{" "}
                            <span className="text-foreground">
                                {order.name ?? "-"}
                            </span>
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                        <IndianRupee size={16} />
                        <span>
                            Total:{" "}
                            <span className="text-foreground">
                                ₹ {order.total ?? "-"}
                            </span>
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail size={16} />
                        <span className="break-all">
                            {order.email ?? "-"}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone size={16} />
                        <span>{order.phone ?? "-"}</span>
                    </div>
                </div>

                {/* Order Items */}
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <Package size={16} />
                        Order Items
                    </div>

                    {Array.isArray(order.items) && order.items.length > 0 ? (
                        <div className="border border-border rounded divide-y divide-border text-sm">
                            {order.items.map((item: any, idx: number) => (
                                <div
                                    key={idx}
                                    className="p-2 flex justify-between"
                                >
                                    <span>
                                        {item.productName ?? "Item"}
                                        {item.quantity
                                            ? ` × ${item.quantity}`
                                            : ""}
                                    </span>
                                    <span>₹ {item.price ?? "-"}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-sm text-muted-foreground">
                            No items found
                        </div>
                    )}
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} />
                    <span>
                        Date:{" "}
                        <span className="text-foreground">
                            {order.createdAt
                                ? new Date(order.createdAt).toLocaleString()
                                : "-"}
                        </span>
                    </span>
                </div>

                {/* Status */}
                <div>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <ClipboardList size={16} />
                        Order Status
                    </label>
                    <select
                        value={status}
                        disabled={saving}
                        onChange={(e) => setStatus(e.target.value)}
                        className="
                            w-full rounded px-3 py-2
                            bg-background text-foreground
                            border border-border
                            focus:outline-none focus:ring-2 focus:ring-accent
                            disabled:opacity-60
                        "
                    >
                        {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3">
                    <button
                        onClick={saveStatus}
                        disabled={saving}
                        className="
                            flex-1 inline-flex items-center justify-center gap-2
                            py-2 bg-accent text-accent-foreground
                            rounded transition disabled:opacity-60
                        "
                    >
                        <Save size={16} />
                        {saving ? "Saving..." : "Save"}
                    </button>

                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="
                            flex-1 py-2
                            border border-border
                            rounded hover:bg-muted
                            transition disabled:opacity-60
                        "
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
