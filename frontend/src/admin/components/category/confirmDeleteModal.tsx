import React from "react";
import { Trash2, X } from "lucide-react";

export default function ConfirmDeleteModal({
    open,
    title = "Confirm delete",
    description,
    loading,
    onConfirm,
    onCancel,
}: {
    open: boolean;
    title?: string;
    description: string;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={loading ? undefined : onCancel}
            />

            {/* Modal */}
            <div
                className="
                    relative w-full max-w-sm
                    bg-card text-foreground
                    rounded-xl border border-border
                    shadow-lg p-6 space-y-4
                    animate-in fade-in zoom-in duration-200
                "
            >
                {/* Header */}
                <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold">
                        {title}
                    </h3>

                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="
                            p-1 rounded
                            hover:bg-muted
                            transition
                            disabled:opacity-50
                        "
                        aria-label="Close"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                    {description}
                </p>

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="
                            flex-1 inline-flex items-center justify-center
                            gap-2 py-2
                            border border-border
                            rounded
                            hover:bg-muted
                            disabled:opacity-60
                        "
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="
                            flex-1 inline-flex items-center justify-center
                            gap-2 py-2
                            bg-red-600 text-white
                            rounded
                            hover:bg-red-700
                            transition
                            disabled:opacity-60
                        "
                    >
                        <Trash2 size={16} />
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}
