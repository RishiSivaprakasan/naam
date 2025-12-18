import { prisma } from "../config/db.js";

/* ================= PUBLIC LIST ================= */

export const listPublicProducts = async (req, res) => {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);
        const perPage = Math.max(Number(req.query.perPage) || 12, 1);
        const skip = (page - 1) * perPage;

        const where = {};

        if (req.query.category) {
            where.category = {
                slug: req.query.category,
            };
        }

        if (req.query.q) {
            where.name = {
                contains: req.query.q,
                mode: "insensitive",
            };
        }

        const [items, total] = await Promise.all([
            prisma.product.findMany({
                where,
                orderBy: { createdAt: "desc" },
                skip,
                take: perPage,
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    price: true,
                    imageUrl: true,
                    shortDescription: true,
                    category: {
                        select: {
                            name: true,
                            slug: true,
                        },
                    },
                },
            }),
            prisma.product.count({ where }),
        ]);

        return res.json({
            items,
            total,
            page,
            perPage,
        });
    } catch (e) {
        console.error("PUBLIC PRODUCTS LIST ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= PRODUCT DETAIL (BY SLUG) ================= */

export const getPublicProductBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const product = await prisma.product.findUnique({
            where: { slug },
            select: {
                id: true,
                name: true,
                slug: true,
                price: true,
                imageUrl: true,
                shortDescription: true,
                fullDescription: true,
                features: true,
                specifications: true,
                additionalDetails: true,
                category: {
                    select: {
                        name: true,
                        slug: true,
                    },
                },
            },
        });

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        return res.json(product);
    } catch (e) {
        console.error("PUBLIC PRODUCT DETAIL ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= FEATURED (MANUAL) ================= */

export const listFeaturedProducts = async (req, res) => {
    try {
        const limit = Math.max(Number(req.query.limit) || 5, 1);

        const items = await prisma.product.findMany({
            where: { featured: true },
            orderBy: { createdAt: "desc" },
            take: limit,
            select: {
                id: true,
                name: true,
                slug: true,
                price: true,
                imageUrl: true,
                category: {
                    select: {
                        name: true,
                        slug: true,
                    },
                },
            },
        });

        return res.json({ items });
    } catch (e) {
        console.error("FEATURED PRODUCTS ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= TOP SELLING / BEST SELLERS ================= */

export const listTopSellingProducts = async (req, res) => {
    try {
        const limit = Math.max(Number(req.query.limit) || 5, 1);

        // 1. Aggregate total quantity sold per product
        const sales = await prisma.orderItem.groupBy({
            by: ["productId"],
            _sum: {
                quantity: true,
            },
            where: {
                productId: { not: null },
                order: {
                    status: { not: "cancelled" },
                },
            },
            orderBy: {
                _sum: {
                    quantity: "desc",
                },
            },
            take: limit,
        });

        // 2. If best sellers exist
        if (sales.length > 0) {
            const productIds = sales.map(s => s.productId);

            const products = await prisma.product.findMany({
                where: {
                    id: { in: productIds },
                },
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    price: true,
                    imageUrl: true,
                    category: {
                        select: {
                            name: true,
                            slug: true,
                        },
                    },
                },
            });

            // Preserve ranking order
            const ordered = productIds
                .map(id => products.find(p => p.id === id))
                .filter(Boolean);

            return res.json({ items: ordered });
        }

        // 3. Fallback: no orders yet → latest products
        const fallback = await prisma.product.findMany({
            orderBy: { createdAt: "desc" },
            take: limit,
            select: {
                id: true,
                name: true,
                slug: true,
                price: true,
                imageUrl: true,
                category: {
                    select: {
                        name: true,
                        slug: true,
                    },
                },
            },
        });

        return res.json({ items: fallback });
    } catch (e) {
        console.error("TOP SELLING PRODUCTS ERROR:", e);
        return res.status(500).json({ error: "Server error" });
    }
};

/* ================= DEPRECATED IMAGE ================= */

export const deprecatedProductImage = (req, res) => {
    res.status(410).send("Image endpoint deprecated");
};
