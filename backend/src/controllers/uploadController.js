import cloudinary from "../config/cloudinary.js";

export const uploadPopupMedia = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "popups",
        });

        return res.json({
            url: result.secure_url,
            publicId: result.public_id,
        });
    } catch (err) {
        console.error("UPLOAD ERROR:", err);
        return res.status(500).json({ error: "Upload failed" });
    }
};
