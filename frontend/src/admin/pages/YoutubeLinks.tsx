import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

import YoutubeLinksTable from "../components/youtube/YoutubeLinksTable";
import YoutubeLinkForm from "../components/youtube/YoutubeLinkForm";
import {
    adminFetchYoutubeLinks,
    adminCreateYoutubeLink,
    adminUpdateYoutubeLink,
    adminDeleteYoutubeLink,
} from "@/admin/adminApi"

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export type YoutubeLink = {
    id: string;
    title: string;
    embedSrc: string;
    createdAt: string;
};

export default function YoutubeLinks() {
    const [items, setItems] = useState<YoutubeLink[]>([]);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<YoutubeLink | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        fetchLinks();
    }, []);

    async function fetchLinks() {
        setLoading(true);
        const data = await adminFetchYoutubeLinks();
        setItems(data);
        setLoading(false);
    }


    function openAdd() {
        setEditing(null);
        setOpen(true);
    }

    function openEdit(item: YoutubeLink) {
        setEditing(item);
        setOpen(true);
    }

    async function save(data: { title: string; iframe: string }) {
        try {
            if (!data.title.trim()) {
                toast({
                    title: "Title is required",
                    variant: "destructive",
                });
                return;
            }

            if (!data.iframe.trim()) {
                toast({
                    title: "YouTube iframe is required",
                    variant: "destructive",
                });
                return;
            }

            if (editing) {
                await adminUpdateYoutubeLink(editing.id, data);
                toast({
                    title: "Video updated successfully",
                });
            } else {
                await adminCreateYoutubeLink(data);
                toast({
                    title: "Video added successfully",
                });
            }

            await fetchLinks();
            setOpen(false);
            setEditing(null);
        } catch (err: any) {
            toast({
                title: "Save failed",
                description:
                    err?.message || "Unable to save YouTube video",
                variant: "destructive",
            });
        }
    }


    async function remove(id: string) {
        if (!confirm("Delete this YouTube video?")) return;

        try {
            await adminDeleteYoutubeLink(id);
            setItems((prev) => prev.filter((i) => i.id !== id));

            toast({
                title: "Video deleted",
            });
        } catch (err: any) {
            toast({
                title: "Delete failed",
                description:
                    err?.message || "Unable to delete video",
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
                <h1 className="text-2xl font-semibold">YouTube Videos</h1>

                <button
                    onClick={openAdd}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-foreground hover:opacity-90 transition"
                >
                    <Plus size={18} />
                    Add Video
                </button>
            </div>

            <YoutubeLinksTable
                items={items}
                loading={loading}
                onEdit={openEdit}
                onDelete={remove}
            />

            <YoutubeLinkForm
                open={open}
                onClose={() => setOpen(false)}
                onSave={save}
                initialData={editing}
            />
        </motion.div>
    );
}
