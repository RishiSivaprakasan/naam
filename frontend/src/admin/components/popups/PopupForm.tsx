import { useRef, useState } from "react";
import { X } from "lucide-react";
import PopupCanvasEditor, {
    PopupCanvasEditorHandle,
} from "@/admin/components/popups/PopupCanvasEditor";
import { adminUploadPopupMedia } from "@/admin/adminApi";
import { dataUrlToBlob } from "@/admin/utils/dataUrlToBlob";
import { useToast } from "@/hooks/use-toast";

export default function PopupForm({
    open,
    onClose,
    onSave,
}: {
    open: boolean;
    onClose: () => void;
    onSave: (data: {
        title: string;
        message: string;
        imageUrl: string;
        startDate: string;
        endDate: string;
        isActive: boolean;
    }) => void;
}) {
    const editorRef = useRef<PopupCanvasEditorHandle | null>(null);
    const { toast } = useToast();

    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [uploading, setUploading] = useState(false);

    if (!open) return null;

    async function submit() {
        if (!editorRef.current) return;

        const cleanTitle = title.trim();
        const cleanMessage = message.trim();

        if (!cleanTitle || !cleanMessage) {
            toast({
                title: "Title and message are required",
                variant: "destructive",
            });
            return;
        }

        if (!startDate || !endDate) {
            toast({
                title: "Select start and end dates",
                variant: "destructive",
            });
            return;
        }

        if (new Date(startDate) > new Date(endDate)) {
            toast({
                title: "Invalid date range",
                variant: "destructive",
            });
            return;
        }

        try {
            setUploading(true);

            const imageData = await editorRef.current.exportImage();
            if (!imageData) return;

            const blob = dataUrlToBlob(imageData);
            const file = new File([blob], "popup.png", {
                type: "image/png",
            });

            const upload = await adminUploadPopupMedia({
                mediaPrimary: file,
            });

            await onSave({
                title: cleanTitle,
                message: cleanMessage,
                imageUrl: upload.mediaPrimary,
                startDate,
                endDate,
                isActive,
            });
        } catch (err: any) {
            toast({
                title: "Failed to save popup",
                description: err?.message || "Something went wrong",
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    }

    return (
        <div className="w-full max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-xl font-semibold">Create Popup</h2>
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 border rounded px-3 py-2 hover:bg-gray-100"
                >
                    <X size={18} />
                    Back
                </button>
            </div>

            {/* Body */}
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
                {/* Title */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Popup title"
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                {/* Message */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Message
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Popup message"
                        rows={3}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                {/* Canvas Editor */}
                <PopupCanvasEditor ref={editorRef} />

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Start date
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            End date
                        </label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>
                </div>

                {/* Active */}
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={isActive}
                        onChange={(e) => setIsActive(e.target.checked)}
                    />
                    <span className="text-sm">Active</span>
                </label>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
                    <button
                        onClick={onClose}
                        disabled={uploading}
                        className="border rounded px-4 py-2 hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={submit}
                        disabled={uploading}
                        className="rounded px-4 py-2 bg-blue-600 text-white hover:bg-blue-700"
                    >
                        {uploading ? "Saving..." : "Save Popup"}
                    </button>
                </div>
            </div>
        </div>
    );
}
