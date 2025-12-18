import { Image as FabricImage, Canvas } from "fabric";

export default function ImageTools({ canvas }: { canvas: Canvas }) {
    async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file || !canvas) return;

        const reader = new FileReader();

        reader.onload = async () => {
            const img = await FabricImage.fromURL(
                reader.result as string,
                { crossOrigin: "anonymous" }
            );

            img.scaleToWidth(200);
            img.set({
                left: canvas.getWidth() / 2,
                top: canvas.getHeight() / 2,
                originX: "center",
                originY: "center",
                selectable: true,
            });

            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
        };

        reader.readAsDataURL(file);
    }

    return (
        <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="w-full text-sm"
        />
    );
}
