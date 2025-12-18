import { Canvas } from "fabric";

export default function ExportTools({ canvas }: { canvas: Canvas }) {
    function exportImage() {
        const dataUrl = canvas.toDataURL({
            multiplier: 2,
            format: "png",
            quality: 1,
        });

        console.log("FINAL IMAGE DATA URL:", dataUrl);
    }

    return (
        <button onClick={exportImage} className="btn-outline w-full">
            Export Image
        </button>
    );
}
