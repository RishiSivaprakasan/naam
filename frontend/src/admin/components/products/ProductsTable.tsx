import React, { useState } from "react";
import { Eye, Pencil, Trash2, X } from "lucide-react";

export type Product = {
    id: number;
    name: string;
    price?: string | number | null;
    imageUrl?: string | null;
    fullDescription?: string | null;
    category?: {
        id: number;
        name: string;
    } | null;
};

interface ProductsTableProps {
    items: Product[];
    loading?: boolean;
    onEdit?: (product: Product) => void;
    onDelete?: (id: number) => void;
}

/* ================= Action Modal ================= */

interface ProductActionModalProps {
    open: boolean;
    product: Product | null;
    onClose: () => void;
    onEdit?: (product: Product) => void;
    onDelete?: (id: number) => void;
}

function ProductActionModal({
    open,
    product,
    onClose,
    onEdit,
    onDelete,
}: ProductActionModalProps) {
    if (!open || !product) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative w-full max-w-sm bg-card text-foreground rounded-xl border border-border shadow-lg p-5">
                <div className="flex items-start justify-between mb-2">
                    <h2 className="text-lg font-semibold">{product.name}</h2>

                    <button
                        onClick={onClose}
                        className="p-1 rounded hover:bg-muted"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div
                    className="text-sm text-muted-foreground mb-4 line-clamp-3"
                    dangerouslySetInnerHTML={{
                        __html:
                            product.fullDescription ||
                            "No description available.",
                    }}
                />

                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            onEdit?.(product);
                            onClose();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border rounded text-sm text-accent hover:bg-accent/10"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={() => {
                            onDelete?.(product.id);
                            onClose();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 border border-red-500 text-red-600 rounded text-sm hover:bg-red-500/10"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ================= Table ================= */

export default function ProductsTable({
    items,
    loading = false,
    onEdit,
    onDelete,
}: ProductsTableProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    return (
        <>
            {/* ================= Desktop Table ================= */}
            <div className="hidden md:block bg-card rounded-xl border shadow-sm overflow-x-auto">
                <table className="min-w-full table-auto">
                    <thead className="border-b bg-muted/50">
                        <tr>
                            <th className="p-3 w-24 text-sm text-center">
                                Image
                            </th>
                            <th className="p-3 text-sm">Name</th>
                            <th className="p-3 w-[260px] text-sm">
                                Description
                            </th>
                            <th className="p-3 w-[160px] text-sm">Category</th>
                            <th className="p-3 w-[120px] text-sm text-center">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="p-4">
                                    Loading...
                                </td>
                            </tr>
                        ) : items.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-4">
                                    No products found
                                </td>
                            </tr>
                        ) : (
                            items.map((p) => (
                                <tr
                                    key={p.id}
                                    className="border-b hover:bg-accent/5"
                                >
                                    {/* Image */}
                                    <td className="p-3 text-center">
                                        {p.imageUrl ? (
                                            <img
                                                src={p.imageUrl}
                                                alt={p.name}
                                                className="w-20 h-14 object-cover rounded mx-auto"
                                            />
                                        ) : (
                                            <div className="w-20 h-14 bg-muted mx-auto flex items-center justify-center text-xs rounded">
                                                No image
                                            </div>
                                        )}
                                    </td>

                                    {/* Name */}
                                    <td className="p-3 font-semibold">
                                        {p.name}
                                    </td>

                                    {/* Description */}
                                    <td className="p-3">
                                        <div
                                            className="text-sm text-muted-foreground line-clamp-1"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    p.fullDescription ||
                                                    "No description",
                                            }}
                                        />
                                    </td>

                                    {/* Category */}
                                    <td className="p-3 text-sm">
                                        {p.category?.name ?? "-"}
                                    </td>

                                    {/* Action */}
                                    <td className="p-3 text-center">
                                        <button
                                            onClick={() =>
                                                setSelectedProduct(p)
                                            }
                                            className="inline-flex items-center gap-2 px-3 py-1.5 border rounded text-sm text-accent hover:bg-accent/10"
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

            {/* ================= Mobile ================= */}
            <div className="md:hidden space-y-3">
                {items.map((p) => (
                    <div
                        key={p.id}
                        className="bg-card rounded-xl border shadow-sm p-3 flex gap-3"
                    >
                        <div className="w-20 h-14">
                            {p.imageUrl ? (
                                <img
                                    src={p.imageUrl}
                                    alt={p.name}
                                    className="w-full h-full object-cover rounded"
                                />
                            ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center text-xs">
                                    No image
                                </div>
                            )}
                        </div>

                        <div className="flex-1">
                            <h3 className="font-semibold text-sm">
                                {p.name}
                            </h3>

                            <div
                                className="text-sm text-muted-foreground line-clamp-1"
                                dangerouslySetInnerHTML={{
                                    __html:
                                        p.fullDescription ||
                                        "No description",
                                }}
                            />

                            <p className="text-xs text-muted-foreground">
                                {p.category?.name ?? "-"}
                            </p>

                            <button
                                onClick={() => setSelectedProduct(p)}
                                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-2 py-1 border rounded text-xs text-accent"
                            >
                                <Eye size={14} />
                                View
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ================= Action Modal ================= */}
            <ProductActionModal
                open={!!selectedProduct}
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        </>
    );
}
