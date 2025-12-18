import { X } from "lucide-react";

const API_BASE =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

type PopupData = {
    title: string;
    message: string;
    mediaPrimary?: string | null;
    mediaSecondary?: string | null;
    backgroundImage?: string | null;
};

export default function AdminPopup({
    data,
    onClose,
}: {
    data: PopupData | null;
    onClose: () => void;
}) {
    if (!data) return null;

    const bgImage = data.backgroundImage
        ? data.backgroundImage.startsWith("http")
            ? data.backgroundImage
            : `${API_BASE}${data.backgroundImage}`
        : undefined;

    const primaryMedia =
        data.mediaPrimary && !data.mediaPrimary.startsWith("http")
            ? `${API_BASE}${data.mediaPrimary}`
            : data.mediaPrimary;

    const secondaryMedia =
        data.mediaSecondary && !data.mediaSecondary.startsWith("http")
            ? `${API_BASE}${data.mediaSecondary}`
            : data.mediaSecondary;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
            role="dialog"
            aria-modal="true"
        >
            <div
                className="relative w-full max-w-md rounded-xl overflow-hidden text-white"
                style={{
                    backgroundImage: bgImage ? `url(${bgImage})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content */}
                <div className="relative p-5 space-y-4">

                    {/* Close */}
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 rounded-full bg-black/40 p-1 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
                        aria-label="Close popup"
                    >
                        <X size={18} />
                    </button>

                    {/* Title */}
                    <h2 className="text-lg font-semibold leading-snug">
                        {data.title}
                    </h2>

                    {/* Message */}
                    <p className="text-sm leading-relaxed opacity-90">
                        {data.message}
                    </p>

                    {/* Media */}
                    {(primaryMedia || secondaryMedia) && (
                        <div className="flex gap-3 items-end">
                            {primaryMedia && (
                                <img
                                    src={primaryMedia}
                                    alt=""
                                    className="w-28 rounded-lg object-cover"
                                    loading="lazy"
                                />
                            )}

                            {secondaryMedia && (
                                <img
                                    src={secondaryMedia}
                                    alt=""
                                    className="w-20 rounded-lg object-cover"
                                    loading="lazy"
                                />
                            )}
                        </div>
                    )}

                    {/* CTA */}
                    <div className="pt-2">
                        <button
                            onClick={onClose}
                            className="w-full rounded-lg bg-white text-black py-2 text-sm font-medium hover:opacity-90"
                        >
                            Got it
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
