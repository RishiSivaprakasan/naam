import React, { useEffect, useMemo, useState } from "react";
import { adminDeleteCategory, adminFetchCategories } from "@/admin/adminApi";
import CategoriesTable, {
    Category,
} from "@/admin/components/category/CategoriesTable";
import CategoryFormModal from "@/admin/components/category/CategoryFormModal";
import ConfirmDeleteModal from "@/admin/components/category/confirmDeleteModal";
import { useToast } from "@/hooks/use-toast";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

const PER_PAGE = 9;

export default function Categories() {
    const { toast } = useToast();

    const [items, setItems] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] =
        useState<Category | null>(null);

    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    /* ================= LOAD ================= */

    async function load() {
        setLoading(true);
        try {
            const res = await adminFetchCategories({
                page,
                perPage: PER_PAGE,
                q: search || undefined,
            });

            if (res?.items) {
                setItems(res.items);
                setTotalPages(res.totalPages ?? 1);
            } else {
                setItems(Array.isArray(res) ? res : []);
                setTotalPages(1);
            }
        } catch {
            setItems([]);
            setTotalPages(1);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, [page]);

    /* ================= EDIT ================= */

    function handleEdit(category: Category) {
        setEditingCategory(category);
        setModalOpen(true);
    }

    /* ================= DELETE ================= */

    function handleDelete(id: string) {
        if (deleting) return;
        setDeleteId(id);
    }

    async function confirmDelete() {
        if (!deleteId) return;

        setDeleting(true);
        try {
            await adminDeleteCategory(deleteId);

            toast({
                title: "Category deleted",
                description: "The category was removed successfully.",
            });

            load();
        } catch (err: any) {
            if (err?.status === 409) {
                toast({
                    title: "Cannot delete category",
                    description:
                        "This category is currently used by one or more products. Please reassign or remove those products before deleting this category.",
                    variant: "destructive",
                });
            } else {
                toast({
                    title: "Delete failed",
                    description: err?.message || "Something went wrong",
                    variant: "destructive",
                });
            }
        } finally {
            setDeleting(false);
            setDeleteId(null);
        }
    }

    /* ================= SEARCH (CLIENT SIDE) ================= */

    const filteredItems = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return items;

        return items.filter((c) =>
            c.name?.toLowerCase().includes(q)
        );
    }, [items, search]);

    return (
        <div className="p-4">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <h1 className="text-xl sm:text-2xl font-semibold text-foreground">
                    Categories
                </h1>

                <button
                    onClick={() => {
                        setEditingCategory(null);
                        setModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 py-2 px-3 rounded bg-accent text-accent-foreground hover:bg-accent/90 transition"
                >
                    <Plus size={16} />
                    New Category
                </button>
            </div>

            {/* Search */}
            <div className="mb-4">
                <input
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    placeholder="Search categories..."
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
            <CategoriesTable
                items={filteredItems}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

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

            {/* Create / Edit Modal */}
            <CategoryFormModal
                open={modalOpen}
                category={editingCategory}
                onClose={() => setModalOpen(false)}
                onSaved={load}
            />

            {/* Delete Confirmation */}
            <ConfirmDeleteModal
                open={!!deleteId}
                loading={deleting}
                title="Delete category"
                description="This action cannot be undone. Are you sure you want to delete this category?"
                onCancel={() => setDeleteId(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
}
