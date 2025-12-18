import { prisma } from "../config/db.js";
import cloudinary from "../config/cloudinary.js";

function slugify(s) {
    return String(s || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/* ================= LIST ================= */

export const listAdminProducts = async (req, res) => {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);
        const perPage = Math.max(Number(req.query.perPage) || 12, 1);
        const skip = (page - 1) * perPage;

        const [items, total] = await Promise.all([
            prisma.product.findMany({
                orderBy: { createdAt: "desc" },
                skip,
                take: perPage,
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    sku: true,
                    price: true,
                    imageUrl: true,
                    featured: true,
                    stock: true,
                    shortDescription: true,
                    fullDescription: true,
                    features: true,
                    specifications: true,
                    additionalDetails: true,
                    createdAt: true,
                    updatedAt: true,
                    categoryId: true,
                    category: {
                        select: {
                            id: true,
                            name: true,
                            slug: true,
                        },
                    },
                },
            }),
            prisma.product.count(),
        ]);

        return res.json({
            items,
            total,
            page,
            perPage,
        });
    } catch (e) {
        console.error("ADMIN GET /api/admin/products ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= CREATE ================= */

export const createAdminProduct = async (req, res) => {
    try {
        const {
            name,
            sku,
            price,
            shortDescription,
            fullDescription,
            categoryId,
            featured,
            stock,
            features,
            specifications,
            additionalDetails,
        } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ error: "Product name is required" });
        }

        if (!categoryId) {
            return res.status(400).json({ error: "categoryId is required" });
        }

        const category = await prisma.category.findUnique({
            where: { id: Number(categoryId) },
        });

        if (!category) {
            return res.status(400).json({ error: "Invalid categoryId" });
        }

        if (sku) {
            const skuExists = await prisma.product.findUnique({
                where: { sku },
            });
            if (skuExists) {
                return res.status(409).json({ error: "SKU already exists" });
            }
        }

        const baseSlug = slugify(name);
        let slug = baseSlug;
        let i = 1;

        while (await prisma.product.findFirst({ where: { slug } })) {
            slug = `${baseSlug}-${i++}`;
        }

        const product = await prisma.product.create({
            data: {
                name: name.trim(),
                slug,
                sku: sku || null,
                price: price || null,
                shortDescription: shortDescription || null,
                fullDescription: fullDescription || null,
                featured: featured === "true",
                stock: stock ? Number(stock) : 0,
                features: features ? JSON.parse(features) : null,
                specifications: specifications
                    ? JSON.parse(specifications)
                    : null,
                additionalDetails: additionalDetails
                    ? JSON.parse(additionalDetails)
                    : null,
                categoryId: Number(categoryId),
                imageUrl: req.file?.path || null,
                imagePublicId: req.file?.filename || null,
            },
        });

        return res.status(201).json(product);
    } catch (e) {
        console.error("ADMIN PRODUCT CREATE ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= UPDATE ================= */

export const updateAdminProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const existing = await prisma.product.findUnique({
            where: { id },
        });

        if (!existing) {
            return res.status(404).json({ error: "Product not found" });
        }

        const {
            name,
            sku,
            price,
            shortDescription,
            fullDescription,
            categoryId,
            featured,
            stock,
            features,
            specifications,
            additionalDetails,
        } = req.body;

        const data = {};

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({ error: "Name cannot be empty" });
            }

            if (name.trim() !== existing.name) {
                const base = slugify(name);
                let slug = base;
                let i = 1;

                while (
                    await prisma.product.findFirst({
                        where: { slug, id: { not: id } },
                    })
                ) {
                    slug = `${base}-${i++}`;
                }

                data.slug = slug;
            }

            data.name = name.trim();
        }

        if (sku !== undefined) {
            if (sku) {
                const skuExists = await prisma.product.findFirst({
                    where: { sku, id: { not: id } },
                });

                if (skuExists) {
                    return res.status(409).json({ error: "SKU already exists" });
                }
            }

            data.sku = sku || null;
        }

        if (price !== undefined) {
            data.price = price === "" ? null : price;
        }

        if (shortDescription !== undefined)
            data.shortDescription = shortDescription || null;

        if (fullDescription !== undefined)
            data.fullDescription = fullDescription || null;

        if (featured !== undefined)
            data.featured = featured === "true" || featured === true;

        if (stock !== undefined)
            data.stock = Number(stock) || 0;

        if (features !== undefined)
            data.features = features ? JSON.parse(features) : null;

        if (specifications !== undefined)
            data.specifications = specifications
                ? JSON.parse(specifications)
                : null;

        if (additionalDetails !== undefined)
            data.additionalDetails = additionalDetails
                ? JSON.parse(additionalDetails)
                : null;

        if (categoryId !== undefined) {
            const category = await prisma.category.findUnique({
                where: { id: Number(categoryId) },
            });

            if (!category) {
                return res.status(400).json({ error: "Invalid categoryId" });
            }

            data.categoryId = Number(categoryId);
        }

        if (req.file) {
            if (existing.imagePublicId) {
                await cloudinary.uploader.destroy(existing.imagePublicId);
            }

            data.imageUrl = req.file.path;
            data.imagePublicId = req.file.filename;
        }

        const updated = await prisma.product.update({
            where: { id },
            data,
        });

        return res.json(updated);
    } catch (e) {
        console.error("ADMIN PRODUCT UPDATE ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= DELETE ================= */

export const deleteAdminProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.product.delete({ where: { id } });

        return res.json({ ok: true });
    } catch (e) {
        console.error("admin DELETE /api/admin/products/:id error:", e);
        return res.status(500).json({ error: "Server error" });
    }
};
