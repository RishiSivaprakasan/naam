import { prisma } from "../config/db.js";

function slugify(s) {
    return String(s || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// GET list
export const getAdminCategories = async (req, res) => {
    try {
        const cats = await prisma.category.findMany({
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                name: true,
                slug: true,
                imageUrl: true,
            },
        });

        res.json(cats);
    } catch (e) {
        console.error("GET ADMIN CATEGORIES ERROR:", e);
        res.status(500).json({ error: "Server error" });
    }
};

// POST create
export const createAdminCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ error: "Category name is required" });
        }

        const exists = await prisma.category.findFirst({
            where: { name: { equals: name.trim(), mode: "insensitive" } },
        });

        if (exists) {
            return res.status(409).json({ error: "Category already exists" });
        }

        const base = slugify(name);
        let slug = base;
        let i = 1;

        while (await prisma.category.findFirst({ where: { slug } })) {
            slug = `${base}-${i++}`;
        }

        const category = await prisma.category.create({
            data: {
                name: name.trim(),
                slug,
                imageUrl: req.file ? req.file.path : null,
                imagePublicId: req.file ? req.file.filename : null,
            },
        });

        res.status(201).json(category);
    } catch (err) {
        console.error("POST ADMIN CATEGORY ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

// PUT update
export const updateAdminCategory = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { name } = req.body;

        const existing = await prisma.category.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({ error: "Category not found" });
        }

        const data = {};

        if (name && name.trim()) {
            const duplicate = await prisma.category.findFirst({
                where: {
                    id: { not: id },
                    name: { equals: name.trim(), mode: "insensitive" },
                },
            });

            if (duplicate) {
                return res
                    .status(409)
                    .json({ error: "Category name already exists" });
            }

            data.name = name.trim();

            if (name.trim() !== existing.name) {
                const base = slugify(name) || "category";
                let slug = base;
                let i = 1;

                while (
                    await prisma.category.findFirst({
                        where: { slug, id: { not: id } },
                    })
                ) {
                    slug = `${base}-${i++}`;
                }

                data.slug = slug;
            }
        }

        if (req.file) {
            data.imageUrl = req.file.path;
            data.imagePublicId = req.file.filename;
            console.log("PUT FILE:", req.file);
        }

        const updated = await prisma.category.update({
            where: { id },
            data,
        });

        res.json(updated);
    } catch (e) {
        console.error("UPDATE CATEGORY ERROR:", e);
        res.status(500).json({ error: "Server error" });
    }
};

// DELETE
export const deleteAdminCategory = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);

        const exists = await prisma.category.findUnique({ where: { id } });
        if (!exists) {
            return res.status(404).json({ error: "Category not found" });
        }

        const productsUsing = await prisma.product.count({
            where: { categoryId: id },
        });

        if (productsUsing > 0) {
            return res.status(409).json({
                error: "Category is in use and cannot be deleted",
            });
        }

        await prisma.category.delete({ where: { id } });

        res.json({ ok: true });
    } catch (e) {
        console.error("DELETE CATEGORY ERROR:", e);
        res.status(500).json({ error: "Server error" });
    }
};
