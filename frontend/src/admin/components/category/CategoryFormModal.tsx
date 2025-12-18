import React, { useEffect, useState } from "react";
import ConfirmDeleteModal from "@/admin/components/category/confirmDeleteModal";
import {
    adminCreateCategory,
    adminUpdateCategory,
    adminDeleteCategory,
} from "@/admin/adminApi";
import { useToast } from "@/hooks/use-toast";

export default function CategoryFormModal({
    open,
    onClose,
    onSaved,
    category,
}: {
    open: boolean;
    onClose: () => void;
    onSaved: () => void;
    category?: any | null;
}) {
    const { toast } = useToast();

    const [name, setName] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);

    /* ================= PREFILL ================= */

    useEffect(() => {
        setName(category?.name ?? "");
        setImage(null);
    }, [category]);

    if (!open) return null;

    /* ================= SAVE ================= */

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (loading || deleting) return;

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("name", name);
            if (image) formData.append("image", image);

            if (category) {
                await adminUpdateCategory(category.id, formData);
                toast({ title: "Category updated" });
            } else {
                await adminCreateCategory(formData);
                toast({ title: "Category created" });
            }

            onSaved();
            onClose();
        } catch (err: any) {
            if (err?.status === 409) {
                toast({
                    title: "Cannot delete category",
                    description:
                        "This category is currently used by one or more products. Please reassign or remove those products before deleting this category.",
                    variant: "destructive",
                });
                return;
            }

            toast({
                title: "Save failed",
                description: err?.message || "Something went wrong",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    }

    /* ================= DELETE ================= */

    function openDeleteConfirm() {
        setConfirmOpen(true);
    }

    async function confirmDelete() {
        if (!category) return;

        setDeleting(true);
        try {
            await adminDeleteCategory(category.id);
            toast({ title: "Category deleted" });
            onSaved();
            onClose();
        } catch (err: any) {
            toast({
                title: "Delete failed",
                description: err?.message || "Unable to delete category",
                variant: "destructive",
            });
        } finally {
            setDeleting(false);
            setConfirmOpen(false);
        }
    }

    return (
        <>
            <div className="fixed inset-0 z-40 flex items-center justify-center">
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/40"
                    onClick={loading || deleting ? undefined : onClose}
                />

                {/* Modal */}
                <form
                    onSubmit={submit}
                    className="
                        relative z-10 w-full max-w-md
                        bg-card text-foreground
                        rounded-lg border border-border
                        shadow-xl p-6 space-y-4
                    "
                >
                    <h2 className="text-lg font-semibold">
                        {category ? "Edit Category" : "New Category"}
                    </h2>

                    {/* Name */}
                    <input
                        required
                        placeholder="Category name"
                        value={name}
                        disabled={loading || deleting}
                        onChange={(e) => setName(e.target.value)}
                        className="
                            w-full rounded px-3 py-2
                            bg-background text-foreground
                            border border-border
                            placeholder:text-muted-foreground
                            focus:outline-none focus:ring-2 focus:ring-accent
                            disabled:opacity-60
                        "
                    />

                    {/* Image */}
                    <input
                        type="file"
                        accept="image/*"
                        disabled={loading || deleting}
                        onChange={(e) =>
                            setImage(e.target.files?.[0] ?? null)
                        }
                        className="w-full text-sm text-muted-foreground disabled:opacity-60"
                    />

                    {category?.imageUrl && !image && (
                        <img
                            src={category.imageUrl}
                            alt="Current"
                            className="w-full h-32 object-cover rounded"
                        />
                    )}


                    {/* Actions */}
                    <div className="flex gap-2 pt-3">
                        <button
                            type="submit"
                            disabled={loading || deleting}
                            className="
                                flex-1 py-2
                                bg-accent text-accent-foreground
                                rounded disabled:opacity-60
                            "
                        >
                            {loading ? "Saving..." : "Save"}
                        </button>

                        {category && (
                            <button
                                type="button"
                                onClick={openDeleteConfirm}
                                disabled={loading || deleting}
                                className="
                                    flex-1 py-2
                                    border border-red-500
                                    text-red-600
                                    rounded disabled:opacity-60
                                    hover:bg-red-500/10
                                "
                            >
                                Delete
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading || deleting}
                            className="
                                flex-1 py-2
                                border border-border
                                rounded disabled:opacity-60
                                hover:bg-muted
                            "
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>

            {/* Confirm Delete */}
            <ConfirmDeleteModal
                open={confirmOpen}
                loading={deleting}
                title="Delete category"
                description="This action cannot be undone. Are you sure you want to delete this category?"
                onCancel={() => setConfirmOpen(false)}
                onConfirm={confirmDelete}
            />
        </>
    );
}
