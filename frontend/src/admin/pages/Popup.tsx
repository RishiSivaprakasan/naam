import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

import PopupsTable from "@/admin/components/popups/PopupsTable";
import PopupForm from "../components/popups/PopupForm";

import {
    adminFetchPopups,
    adminCreatePopup,
    adminUpdatePopup,
    adminDeletePopup,
} from "@/admin/adminApi";

export type Popup = {
    id: string;
    title: string;
    message: string;

    imageUrl: string;

    startDate: string;
    endDate: string;
    isActive: boolean;

    createdAt?: string;
    updatedAt?: string;
};

export default function Popups() {
    const [items, setItems] = useState<Popup[]>([]);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Popup | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        fetchPopups();
    }, []);

    async function fetchPopups() {
        setLoading(true);
        try {
            const data = await adminFetchPopups();
            setItems(data);
        } finally {
            setLoading(false);
        }
    }

    function openAdd() {
        setEditing(null);
        setOpen(true);
    }

    function openEdit(item: Popup) {
        setEditing(item);
        setOpen(true);
    }

    async function save(data: {
        title: string;
        message: string;
        imageUrl: string;
        startDate: string;
        endDate: string;
        isActive: boolean;
    }) {
        try {
            const title = (data.title ?? "").trim();
            const message = (data.message ?? "").trim();

            if (!title || !message) {
                toast({
                    title: "Title and message are required",
                    variant: "destructive",
                });
                return;
            }

            if (!data.imageUrl) {
                toast({
                    title: "Popup image is required",
                    variant: "destructive",
                });
                return;
            }

            if (new Date(data.startDate) > new Date(data.endDate)) {
                toast({
                    title: "Invalid date range",
                    variant: "destructive",
                });
                return;
            }

            const payload = {
                title,
                message,
                imageUrl: data.imageUrl,
                startDate: data.startDate,
                endDate: data.endDate,
                isActive: data.isActive,
            };

            if (editing) {
                await adminUpdatePopup(editing.id, payload);
                toast({ title: "Popup updated successfully" });
            } else {
                await adminCreatePopup(payload);
                toast({ title: "Popup created successfully" });
            }

            await fetchPopups();
            setOpen(false);
            setEditing(null);
        } catch (err: any) {
            toast({
                title: "Save failed",
                description: err?.message || "Unable to save popup",
                variant: "destructive",
            });
        }
    }

    async function remove(id: string) {
        if (!confirm("Delete this popup?")) return;

        try {
            await adminDeletePopup(id);
            setItems((prev) => prev.filter((p) => p.id !== id));
            toast({ title: "Popup deleted" });
        } catch (err: any) {
            toast({
                title: "Delete failed",
                description: err?.message || "Unable to delete popup",
                variant: "destructive",
            });
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Popups</h1>

                <button
                    onClick={openAdd}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                    <Plus size={18} />
                    Add Popup
                </button>
            </div>

            <PopupsTable
                items={items}
                loading={loading}
                onEdit={openEdit}
                onDelete={remove}
            />

            <PopupForm
                open={open}
                onClose={() => setOpen(false)}
                onSave={save}
                initialData={editing}
            />
        </motion.div>
    );
}
