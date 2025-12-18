import React from "react";
import { Pencil, Trash2 } from "lucide-react";

export type Category = {
    id: string;
    name: string;
    description?: string;
    imageUrl?: string | null;
};

interface CategoriesTableProps {
    items: Category[];
    loading?: boolean;
    onEdit?: (category: Category) => void;
    onDelete?: (id: string) => void;
}

export default function CategoriesTable({
    items,
    loading = false,
    onEdit,
    onDelete,
}: CategoriesTableProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {loading ? (
                <div className="p-4 bg-card text-muted-foreground rounded-xl border border-border shadow-sm">
                    Loading...
                </div>
            ) : items.length === 0 ? (
                <div className="p-4 bg-card text-muted-foreground rounded-xl border border-border shadow-sm">
                    No categories found
                </div>
            ) : (
                items.map((c) => (
                    <div
                        key={c.id}
                        className="
                            p-4 bg-card text-foreground
                            rounded-xl border border-border
                            shadow-sm flex flex-col
                            transition-all
                            hover:shadow-md hover:-translate-y-0.5
                        "
                    >
                        {/* Image */}
                        <div className="w-full h-32 mb-3 overflow-hidden rounded-lg bg-muted">
                            {c.imageUrl ? (
                                <img
                                    src={c.imageUrl}
                                    alt={c.name}
                                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                    loading="lazy"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                    No image
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <div className="font-semibold text-foreground">
                                {c.name}
                            </div>

                            {c.description && (
                                <div className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                    {c.description}
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex gap-2">
                            <button
                                onClick={() => onEdit?.(c)}
                                className="
                                    flex-1 inline-flex items-center justify-center gap-2
                                    px-3 py-1.5
                                    border border-border
                                    rounded text-sm
                                    text-accent
                                    hover:bg-accent/10
                                    transition
                                "
                            >
                                <Pencil size={14} />
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete?.(c.id)}
                                className="
                                    flex-1 inline-flex items-center justify-center gap-2
                                    px-3 py-1.5
                                    border border-red-500
                                    rounded text-sm
                                    text-red-600
                                    hover:bg-red-500/10
                                    transition
                                "
                            >
                                <Trash2 size={14} />
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
