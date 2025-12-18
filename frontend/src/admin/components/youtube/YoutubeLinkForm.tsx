import { useEffect, useState } from "react";
import { X, Youtube } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { YoutubeLink } from "@/admin/pages/YoutubeLinks";

function extractPreviewSrc(iframe: string) {
    if (!iframe) return "";
    const match = iframe.match(/src="([^"]+)"/);
    return match ? match[1] : "";
}

export default function YoutubeLinkForm({
    open,
    onClose,
    onSave,
    initialData,
}: {
    open: boolean;
    onClose: () => void;
    onSave: (data: { title: string; iframe: string }) => void;
    initialData: YoutubeLink | null;
}) {
    const [title, setTitle] = useState("");
    const [iframe, setIframe] = useState("");

    const previewSrc = extractPreviewSrc(iframe);

    useEffect(() => {
        setTitle(initialData?.title ?? "");
        setIframe(
            initialData?.embedSrc
                ? `<iframe src="${initialData.embedSrc}" frameborder="0" allowfullscreen></iframe>`
                : ""
        );
    }, [initialData]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center"
                >
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="relative z-10 w-full max-w-md bg-card rounded-2xl border border-border p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Youtube size={18} />
                                {initialData ? "Edit Video" : "Add Video"}
                            </h3>
                            <button onClick={onClose}>
                                <X size={18} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <input
                                placeholder="Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full rounded-xl border border-border px-3 py-2"
                            />

                            <textarea
                                placeholder='Paste YouTube iframe embed code here'
                                value={iframe}
                                onChange={(e) => setIframe(e.target.value)}
                                rows={4}
                                className="w-full rounded-xl border border-border px-3 py-2 resize-none"
                            />

                            {/* IFRAME PREVIEW */}
                            {previewSrc && (
                                <div className="aspect-video w-full overflow-hidden rounded-xl border bg-black">
                                    <iframe
                                        src={previewSrc}
                                        className="w-full h-full"
                                        loading="lazy"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            )}

                            <div className="flex justify-end gap-2 pt-4">
                                <button
                                    onClick={onClose}
                                    className="px-4 py-2 rounded-xl border"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => onSave({ title, iframe })}
                                    className="px-4 py-2 rounded-xl bg-accent text-accent-foreground"
                                    disabled={!title || !previewSrc}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
