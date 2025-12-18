import React from "react";
import { Eye, Pencil, Trash2, X } from "lucide-react";
import { Product } from "@/data/products";

interface ProductActionModalProps {
    open: boolean;
    product: Product | null;
    onClose: () => void;
    onEdit?: (product: Product) => void;
    onDelete?: (id: string) => void;
}

export default function ProductActionModal({
    open,
    product,
    onClose,
    onEdit,
    onDelete,
}: ProductActionModalProps) {
    if (!open || !product) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-sm bg-white rounded-xl shadow-lg p-6 animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                    <h2 className="text-lg font-semibold">
                        {product.name}
                    </h2>

                    <button
                        onClick={onClose}
                        className="p-1 rounded hover:bg-muted transition"
                        aria-label="Close"
                    >
                        <X size={18} />
                    </button>
                </div>

                <p className="text-sm text-muted-foreground mb-5">
                    Choose an action for this product.
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={() => {
                            onEdit?.(product);
                            onClose();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border border-border rounded text-sm text-accent hover:bg-accent/10 transition"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={() => {
                            onDelete?.(product.id);
                            onClose();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border border-red-500 text-red-600 rounded text-sm hover:bg-red-500/10 transition"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>

                {/* Cancel */}
                <button
                    onClick={onClose}
                    className="mt-4 w-full text-sm text-muted-foreground hover:underline"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
}
