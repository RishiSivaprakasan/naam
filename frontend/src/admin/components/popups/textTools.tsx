import { useState } from "react";
import { Canvas, Textbox } from "fabric";

export default function TextTools({ canvas }: { canvas: Canvas }) {
    const [color, setColor] = useState("#000000");
    const [fontSize, setFontSize] = useState(28);

    function addText() {
        const text = new Textbox("Edit text", {
            left: 50,
            top: 50,
            fontSize,
            fill: color,
            fontFamily: "Arial",
            selectable: true,
        });

        canvas.add(text);
        canvas.setActiveObject(text);
        canvas.renderAll();
    }

    function updateSelectedText(updates: Partial<Textbox>) {
        const obj = canvas.getActiveObject();
        if (!obj || obj.type !== "textbox") return;

        obj.set(updates);
        canvas.renderAll();
    }

    function handleColorChange(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setColor(value);
        updateSelectedText({ fill: value });
    }

    function handleFontSizeChange(e: React.ChangeEvent<HTMLInputElement>) {
        const value = Number(e.target.value);
        setFontSize(value);
        updateSelectedText({ fontSize: value });
    }

    return (
        <div className="space-y-2">
            <button onClick={addText} className="btn-primary w-full">
                Add Text
            </button>

            <div className="flex items-center justify-between gap-2">
                <label className="text-sm">Color</label>
                <input
                    type="color"
                    value={color}
                    onChange={handleColorChange}
                />
            </div>

            <div className="flex items-center justify-between gap-2">
                <label className="text-sm">Font Size</label>
                <input
                    type="number"
                    min={10}
                    max={120}
                    value={fontSize}
                    onChange={handleFontSizeChange}
                    className="w-20 border rounded px-2 py-1 text-sm"
                />
            </div>
        </div>
    );
}
