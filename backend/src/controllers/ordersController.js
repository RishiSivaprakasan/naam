import { prisma } from "../config/db.js";

// -----------------
// PUBLIC: Create order (customers)
// -----------------
export const createOrder = async (req, res) => {
    try {
        const body = req.body;

        if (
            !body ||
            typeof body.checkout !== "object" ||
            !Array.isArray(body.items)
        ) {
            return res.status(400).json({
                error: "Invalid payload. Expect { checkout: {...}, items: [...] }",
            });
        }

        const { checkout, items } = body;

        if (!checkout.name || !checkout.email || !checkout.phone) {
            return res.status(400).json({
                error: "Missing required checkout fields: name, email, phone",
            });
        }

        if (items.length === 0) {
            return res.status(400).json({ error: "Cart cannot be empty" });
        }

        const normalizedItems = items.map((it) => {
            const qty = Math.max(1, Number(it.quantity || 1));
            const price = Number(it.price || 0);
            const pid =
                it.id != null && !Number.isNaN(Number(it.id))
                    ? Number(it.id)
                    : null;

            return {
                productId: pid,
                productName: String(it.name || "Unknown"),
                productSlug: it.slug ?? null,
                categoryName: it.categoryName ?? null,
                price,
                quantity: qty,
            };
        });

        const computedTotal = normalizedItems.reduce(
            (s, it) => s + (it.price || 0) * (it.quantity || 1),
            0
        );

        const created = await prisma.order.create({
            data: {
                name: String(checkout.name),
                email: String(checkout.email),
                phone: String(checkout.phone),
                company: checkout.company ?? null,
                notes: checkout.notes ?? null,
                total: Number(body.total ?? computedTotal),
                items: {
                    create: normalizedItems.map((it) => ({
                        productId: it.productId,
                        productName: it.productName,
                        productSlug: it.productSlug,
                        categoryName: it.categoryName,
                        price: it.price,
                        quantity: it.quantity,
                    })),
                },
            },
            include: { items: true },
        });

        return res.status(201).json({ data: created });
    } catch (err) {
        console.error("Create order error:", err);
        return res.status(500).json({ error: "Failed to create order" });
    }
};

// -----------------
// ADMIN: List orders (paginated)
// -----------------
export const listOrders = async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 25);
    const status =
        typeof req.query.status === "string" ? req.query.status : undefined;

    const where = status ? { status } : undefined;

    try {
        const [data, total] = await Promise.all([
            prisma.order.findMany({
                where,
                orderBy: { createdAt: "desc" },
                include: { items: true },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.order.count({ where }),
        ]);

        return res.json({ data, meta: { page, limit, total } });
    } catch (err) {
        console.error("Error fetching orders:", err);
        return res.status(500).json({ error: "Failed to fetch orders" });
    }
};

// -----------------
// ADMIN: Get single order
// -----------------
export const getOrderById = async (req, res) => {
    try {
        const order = await prisma.order.findUnique({
            where: { id: req.params.id },
            include: { items: true },
        });

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        return res.json({ data: order });
    } catch (err) {
        console.error("Error fetching order:", err);
        return res.status(500).json({ error: "Failed to fetch order" });
    }
};

// -----------------
// ADMIN: Update order
// -----------------
export const updateOrder = async (req, res) => {
    const allowed = ["pending", "processing", "completed", "cancelled"];
    const { status, notes } = req.body;

    const data = {};

    if (status) {
        if (!allowed.includes(status)) {
            return res.status(400).json({ error: "Invalid status" });
        }
        data.status = status;
    }

    if (typeof notes === "string") {
        data.notes = notes;
    }

    try {
        const updated = await prisma.order.update({
            where: { id: req.params.id },
            data,
            include: { items: true },
        });

        return res.json({ data: updated });
    } catch (err) {
        console.error("Update order failed:", err);
        return res.status(500).json({ error: "Failed to update order" });
    }
};
