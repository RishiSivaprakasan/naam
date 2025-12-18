import React, { useEffect, useState } from "react";
import { buildUrl } from "@/lib/api";
import { adminCreateProduct, adminUpdateProduct } from "@/admin/adminApi";
import { useToast } from "@/hooks/use-toast";
import { X, Plus } from "lucide-react";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

type Category = {
    id: number;
    name: string;
};

export default function ProductFormModal({
    open,
    onClose,
    onSaved,
    product,
}: {
    open: boolean;
    onClose: () => void;
    onSaved: () => void;
    product?: any | null;
}) {
    const { toast } = useToast();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [fullDescription, setFullDescription] = useState("");
    const [features, setFeatures] = useState<string[]>([""]);
    const [image, setImage] = useState<File | null>(null);

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);

    /* ================= LOAD CATEGORIES ================= */

    useEffect(() => {
        if (!open) return;

        (async () => {
            try {
                const res = await fetch(buildUrl("/api/admin/categories"), {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
                    },
                }).then((r) => r.json());

                setCategories(Array.isArray(res) ? res : []);
            } catch {
                setCategories([]);
            }
        })();
    }, [open]);

    /* ================= PREFILL (EDIT MODE) ================= */

    useEffect(() => {
        if (product) {
            setName(product.name ?? "");
            setPrice(product.price ? String(product.price) : "");
            setCategoryId(
                product.categoryId
                    ? String(product.categoryId)
                    : product.category?.id
                        ? String(product.category.id)
                        : ""
            );
            setFullDescription(product.fullDescription ?? "");
            setFeatures(
                Array.isArray(product.features) && product.features.length
                    ? product.features
                    : [""]
            );
            setImage(null);
        } else {
            setName("");
            setPrice("");
            setCategoryId("");
            setFullDescription("");
            setFeatures([""]);
            setImage(null);
        }
    }, [product]);

    if (!open) return null;

    /* ================= SUBMIT ================= */

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (loading) return;

        if (!name.trim()) {
            toast({ title: "Product name is required", variant: "destructive" });
            return;
        }

        if (!categoryId) {
            toast({ title: "Category is required", variant: "destructive" });
            return;
        }

        const validFeatures = features.filter((f) => f.trim() !== "");
        if (validFeatures.length === 0) {
            toast({
                title: "At least one feature is required",
                variant: "destructive",
            });
            return;
        }

        if (!product && !image) {
            toast({
                title: "Product image is required",
                variant: "destructive",
            });
            return;
        }

        try {
            setLoading(true);

            const fd = new FormData();
            fd.append("name", name.trim());
            fd.append("categoryId", categoryId);

            if (price !== "") fd.append("price", price);

            fd.append("shortDescription", "");
            fd.append("fullDescription", fullDescription);
            fd.append("features", JSON.stringify(validFeatures));

            if (image) {
                fd.append("image", image);
            }

            if (product) {
                await adminUpdateProduct(product.id, fd);
                toast({ title: "Product updated successfully" });
            } else {
                await adminCreateProduct(fd);
                toast({ title: "Product created successfully" });
            }

            onSaved();
            onClose();
        } catch (err: any) {
            toast({
                title: "Save failed",
                description: err?.message || "Unable to save product",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    }

    /* ================= UI ================= */

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/40"
                onClick={loading ? undefined : onClose}
            />

            <form
                onSubmit={submit}
                className="
                    relative w-full sm:max-w-xl md:max-w-2xl
                    max-h-[95vh] overflow-y-auto
                    bg-card text-foreground
                    rounded-xl border border-border shadow-xl
                    p-4 sm:p-6 space-y-4
                "
            >
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                    <h2 className="text-lg font-semibold">
                        {product ? "Edit Product" : "New Product"}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 rounded hover:bg-muted"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Name */}
                <input
                    placeholder="Product name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded px-3 py-2 border"
                />

                {/* Price */}
                <input
                    type="number"
                    placeholder="Price (optional)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded px-3 py-2 border"
                />

                {/* Category */}
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full rounded px-3 py-2 border"
                >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>

                {/* Features */}
                <div className="space-y-2">
                    {features.map((f, i) => (
                        <input
                            key={i}
                            value={f}
                            onChange={(e) => {
                                const copy = [...features];
                                copy[i] = e.target.value;
                                setFeatures(copy);
                            }}
                            placeholder="Feature"
                            className="w-full rounded px-3 py-2 border"
                        />
                    ))}

                    <button
                        type="button"
                        onClick={() => setFeatures([...features, ""])}
                        className="text-sm text-accent flex items-center gap-1"
                    >
                        <Plus size={14} />
                        Add feature
                    </button>
                </div>

                {/* Description */}
                <div className="rounded-md border">
                    <CKEditor
                        editor={ClassicEditor as any}
                        data={fullDescription}
                        onChange={(_, editor) =>
                            setFullDescription(editor.getData())
                        }
                    />
                </div>

                {/* Image */}
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                />

                {product?.imageUrl && !image && (
                    <img
                        src={product.imageUrl}
                        className="w-full h-32 object-cover rounded"
                    />
                )}

                {/* Actions */}
                <div className="flex gap-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-accent py-2 rounded"
                    >
                        {loading ? "Saving..." : "Save"}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 border py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
