import React, {
    useState,
    useRef,
    useCallback,
    useImperativeHandle,
    forwardRef,
} from "react";
import { toast } from "react-hot-toast";
import html2canvas from "html2canvas";

interface PopupCanvasEditorProps {
    onExport?: (imageData: string) => void;
}

interface TextBlock {
    id: string;
    text: string;
    x: number;
    y: number;
}

export interface PopupCanvasEditorHandle {
    exportImage: () => Promise<string | null>;
}

const PopupCanvasEditor = forwardRef<
    PopupCanvasEditorHandle,
    PopupCanvasEditorProps
>(({ onExport }, ref) => {
    const [textBlocks, setTextBlocks] = useState<TextBlock[]>([
        { id: "1", text: "Enter text", x: 50, y: 50 },
    ]);

    const [textColor, setTextColor] = useState("#ffffff");
    const [backgroundColor, setBackgroundColor] = useState("#1e40af");
    const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
    const [fontFamily, setFontFamily] = useState("sans-serif");
    const [textShadow, setTextShadow] = useState(true);
    const [overlayOpacity, setOverlayOpacity] = useState(30);
    const [aspectRatio, setAspectRatio] = useState("4:3");

    const fileInputRef = useRef<HTMLInputElement>(null);
    const coverRef = useRef<HTMLDivElement>(null);
    const [draggingId, setDraggingId] = useState<string | null>(null);

    const handleBackgroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error("File too large (max 5MB)");
            return;
        }

        if (!file.type.startsWith("image/")) {
            toast.error("Invalid image file");
            return;
        }

        const reader = new FileReader();
        reader.onload = (ev) =>
            setBackgroundImage(ev.target?.result as string);
        reader.readAsDataURL(file);
    };

    const generateCoverImage = useCallback(async () => {
        if (!coverRef.current) return null;

        try {
            const canvas = await html2canvas(coverRef.current, {
                scale: 2,
                backgroundColor: null,
                useCORS: true,
            });
            return canvas.toDataURL("image/png");
        } catch {
            return null;
        }
    }, []);

    const handleSave = async () => {
        const hasText = textBlocks.some((b) => b.text.trim());
        if (!hasText) {
            toast.error("Add at least one text line");
            return null;
        }

        const img = await generateCoverImage();
        if (!img) {
            toast.error("Failed to generate image");
            return null;
        }

        onExport?.(img);
        return img;
    };

    useImperativeHandle(ref, () => ({
        exportImage: handleSave,
    }));

    const aspectClass = {
        "1:1": "aspect-square",
        "2:3": "aspect-[2/3]",
        "3:4": "aspect-[3/4]",
        "4:3": "aspect-[4/3]",
    }[aspectRatio];

    return (
        <div className="border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b">
                <h3 className="text-lg font-semibold">
                    Design Your Event Poster
                </h3>
            </div>

            <div className="flex flex-col md:flex-row min-h-[500px] md:h-[70vh]">
                {/* Controls */}
                <div className="w-full md:w-2/5 lg:w-1/3 p-4 md:p-6 bg-gray-50 overflow-y-auto">
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-medium mb-2">Text</h4>
                            {textBlocks.map((block) => (
                                <input
                                    key={block.id}
                                    value={block.text}
                                    onChange={(e) =>
                                        setTextBlocks((p) =>
                                            p.map((b) =>
                                                b.id === block.id
                                                    ? {
                                                        ...b,
                                                        text: e.target.value,
                                                    }
                                                    : b
                                            )
                                        )
                                    }
                                    className="w-full border rounded px-3 py-2 mb-2"
                                />
                            ))}
                            <button
                                className="w-full border rounded px-3 py-2 hover:bg-gray-100"
                                onClick={() =>
                                    setTextBlocks((p) => [
                                        ...p,
                                        {
                                            id: Date.now().toString(),
                                            text: "Enter text",
                                            x: 50,
                                            y: 50,
                                        },
                                    ])
                                }
                            >
                                Add Text
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="color"
                                value={textColor}
                                onChange={(e) =>
                                    setTextColor(e.target.value)
                                }
                                className="w-full h-10"
                            />
                            <select
                                value={fontFamily}
                                onChange={(e) =>
                                    setFontFamily(e.target.value)
                                }
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="sans-serif">Sans</option>
                                <option value="serif">Serif</option>
                                <option value="monospace">Mono</option>
                            </select>
                        </div>

                        <input
                            type="file"
                            ref={fileInputRef}
                            hidden
                            accept="image/*"
                            onChange={handleBackgroundChange}
                        />
                        <button
                            className="w-full border rounded px-3 py-2 hover:bg-gray-100"
                            onClick={() =>
                                fileInputRef.current?.click()
                            }
                        >
                            Upload Background
                        </button>

                        <select
                            value={aspectRatio}
                            onChange={(e) =>
                                setAspectRatio(e.target.value)
                            }
                            className="w-full border rounded px-3 py-2"
                        >
                            <option value="2:3">2:3</option>
                            <option value="3:4">3:4</option>
                            <option value="4:3">4:3</option>
                            <option value="1:1">1:1</option>
                        </select>
                    </div>
                </div>

                {/* Preview */}
                <div className="w-full md:w-3/5 lg:w-2/3 p-4 flex justify-center items-center">
                    <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg">
                        <div
                            ref={coverRef}
                            className={`${aspectClass} relative rounded-lg overflow-hidden`}
                            style={{
                                backgroundColor: backgroundImage
                                    ? "transparent"
                                    : backgroundColor,
                                backgroundImage: backgroundImage
                                    ? `url(${backgroundImage})`
                                    : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                            onMouseMove={(e) => {
                                if (!draggingId || !coverRef.current)
                                    return;
                                const r =
                                    coverRef.current.getBoundingClientRect();
                                const x =
                                    ((e.clientX - r.left) / r.width) *
                                    100;
                                const y =
                                    ((e.clientY - r.top) / r.height) *
                                    100;

                                setTextBlocks((p) =>
                                    p.map((b) =>
                                        b.id === draggingId
                                            ? {
                                                ...b,
                                                x: Math.min(
                                                    100,
                                                    Math.max(0, x)
                                                ),
                                                y: Math.min(
                                                    100,
                                                    Math.max(0, y)
                                                ),
                                            }
                                            : b
                                    )
                                );
                            }}
                            onMouseUp={() => setDraggingId(null)}
                            onMouseLeave={() => setDraggingId(null)}
                        >
                            <div
                                className="absolute inset-0"
                                style={{
                                    backgroundColor: `rgba(0,0,0,${overlayOpacity / 100
                                        })`,
                                }}
                            />
                            {textBlocks.map((b) =>
                                b.text.trim() ? (
                                    <p
                                        key={b.id}
                                        onMouseDown={() =>
                                            setDraggingId(b.id)
                                        }
                                        className="absolute text-xl font-bold cursor-move"
                                        style={{
                                            left: `${b.x}%`,
                                            top: `${b.y}%`,
                                            transform:
                                                "translate(-50%,-50%)",
                                            color: textColor,
                                            fontFamily,
                                            textShadow: textShadow
                                                ? "2px 2px 4px #000"
                                                : "none",
                                        }}
                                    >
                                        {b.text}
                                    </p>
                                ) : null
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default PopupCanvasEditor;
