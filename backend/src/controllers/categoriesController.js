import { prisma } from "../config/db.js";

export const getPublicCategories = async (req, res) => {
    try {
        const items = await prisma.category.findMany({
            orderBy: { name: "asc" },
        });
        res.json(items);
    } catch (err) {
        console.error("CATEGORIES API ERROR:", err);
        res.status(500).json({
            error: "Categories API error",
            details: err.message,
        });
    }
};

export const getCategoryImage = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res
                .status(400)
                .json({ error: "Invalid category ID format" });
        }

        const category = await prisma.category.findUnique({
            where: { id },
            select: { image: true, imageMime: true },
        });

        if (!category || !category.image || !category.imageMime) {
            return res
                .status(404)
                .json({ error: "Image data not found in DB" });
        }

        res.setHeader("Content-Type", category.imageMime);
        res.send(category.image);
    } catch (err) {
        console.error("GET /api/categories/:id/image error:", err);
        res.status(500).json({ error: "Category image error" });
    }
};
