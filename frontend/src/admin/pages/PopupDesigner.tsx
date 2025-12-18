import { useEffect, useRef, useState } from "react";
import { Canvas } from "fabric";

import TextTools from "../components/popups/textTools";
import ImageTools from "../components/popups/imageTools";
import ExportTools from "../components/popups/exportTools";

export default function PopupDesigner() {
    const canvasEl = useRef<HTMLCanvasElement | null>(null);
    const [canvas, setCanvas] = useState<Canvas | null>(null);

    useEffect(() => {
        if (!canvasEl.current) return;

        const fabricCanvas = new Canvas(canvasEl.current, {
            width: 600,
            height: 400,
            backgroundColor: "#ffffff",
            preserveObjectStacking: true,
        });

        setCanvas(fabricCanvas);

        return () => {
            fabricCanvas.dispose();
        };
    }, []);

    return (
        <div className="flex gap-6 p-6">
            {/* Toolbar */}
            <div className="w-64 space-y-4 bg-muted rounded-xl p-4">
                {canvas && (
                    <>
                        <TextTools canvas={canvas} />
                        <ImageTools canvas={canvas} />
                        <ExportTools canvas={canvas} />
                    </>
                )}
            </div>

            {/* Canvas */}
            <div className="flex-1 flex justify-center items-start">
                <canvas
                    ref={canvasEl}
                    className="border rounded-lg bg-white"
                />
            </div>
        </div>
    );
}
