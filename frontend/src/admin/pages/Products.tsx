import React, { useEffect, useMemo, useState } from "react";
import { fetchProducts } from "@/lib/api";
import { adminDeleteProduct, adminFetchProducts } from "@/admin/adminApi";
import ProductsTable, {
    Product,
} from "@/admin/components/products/ProductsTable";
import ProductFormModal from "@/admin/components/products/ProductFormModal";
import ConfirmDeleteModal from "@/admin/components/category/confirmDeleteModal";
import { useToast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";

export default function Products() {
    const { toast } = useToast();

    const [items, setItems] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] =
        useState<Product | null>(null);

    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [deleting, setDeleting] = useState(false);

    /* ================= LOAD PRODUCTS ================= */

    async function loadProducts() {
        setLoading(true);
        try {
            const res = await adminFetchProducts({ auth: true });

            if (Array.isArray(res)) {
                setItems(res);
            } else if (res?.items && Array.isArray(res.items)) {
                setItems(res.items);
            } else {
                setItems([]);
            }
        } catch {
            setItems([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    /* ================= EDIT ================= */

    function handleEdit(product: Product) {
        setEditingProduct(product);
        setModalOpen(true);
    }

    /* ================= DELETE ================= */

    function handleDelete(id: number) {
        setDeleteId(id);
    }

    async function confirmDelete() {
        if (!deleteId) return;

        setDeleting(true);
        try {
            await adminDeleteProduct(deleteId);

            toast({
                title: "Product deleted",
                description: "The product was removed successfully.",
            });

            await loadProducts();
        } catch (err: any) {
            toast({
                title: "Delete failed",
                description: err?.message || "Unable to delete product",
                variant: "destructive",
            });
        } finally {
            setDeleting(false);
            setDeleteId(null);
        }
    }

    /* ================= SEARCH (CLIENT SIDE) ================= */

    const filteredItems = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return items;

        return items.filter((p) => {
            const name = p.name?.toLowerCase() ?? "";
            const category = p.category?.name?.toLowerCase() ?? "";
            return name.includes(q) || category.includes(q);
        });
    }, [items, search]);

    return (
        <div className="p-4">
            {/* ================= HEADER ================= */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <h1 className="text-xl sm:text-2xl font-semibold">
                    Products
                </h1>

                <button
                    onClick={() => {
                        setEditingProduct(null);
                        setModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 py-2 px-3 rounded bg-accent text-accent-foreground hover:bg-accent/90 transition"
                >
                    <Plus size={16} />
                    New Product
                </button>
            </div>

            {/* ================= SEARCH ================= */}
            <div className="mb-4">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by product or category..."
                    className="
                        w-full sm:max-w-sm
                        rounded px-3 py-2 text-sm
                        bg-background text-foreground
                        border border-border
                        placeholder:text-muted-foreground
                        focus:outline-none
                        focus:ring-2 focus:ring-accent
                    "
                />
            </div>

            {/* ================= TABLE ================= */}
            <ProductsTable
                items={filteredItems}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* ================= PRODUCT FORM MODAL ================= */}
            <ProductFormModal
                open={modalOpen}
                product={editingProduct}
                onClose={() => setModalOpen(false)}
                onSaved={loadProducts}
            />

            {/* ================= DELETE CONFIRM ================= */}
            <ConfirmDeleteModal
                open={deleteId !== null}
                loading={deleting}
                title="Delete product"
                description="This action cannot be undone. Are you sure you want to delete this product?"
                onCancel={() => setDeleteId(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
}
