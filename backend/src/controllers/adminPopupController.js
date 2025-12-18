import { prisma } from "../config/db.js";

/**
 * CREATE POPUP
 */
export const createPopup = async (req, res) => {
    try {
        const {
            title,
            message,
            imageUrl,
            startDate,
            endDate,
            isActive,
        } = req.body;

        if (!title || !message || !imageUrl || !startDate || !endDate) {
            return res.status(400).json({
                error: "Required fields missing",
            });
        }

        if (new Date(startDate) > new Date(endDate)) {
            return res.status(400).json({
                error: "Invalid date range",
            });
        }

        const popup = await prisma.popup.create({
            data: {
                title: title.trim(),
                message: message.trim(),
                imageUrl,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                isActive: Boolean(isActive),
            },
        });

        return res.status(201).json(popup);
    } catch (err) {
        console.error("CREATE POPUP ERROR:", err);
        return res.status(500).json({
            error: "Server error",
        });
    }
};

/**
 * UPDATE POPUP
 */
export const updatePopup = async (req, res) => {
    try {
        const id = req.params.id; // STRING ID (cuid)

        const {
            title,
            message,
            imageUrl,
            startDate,
            endDate,
            isActive,
        } = req.body;

        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            return res.status(400).json({
                error: "Invalid date range",
            });
        }

        const popup = await prisma.popup.update({
            where: { id },
            data: {
                title: title ? title.trim() : undefined,
                message: message ? message.trim() : undefined,
                imageUrl: imageUrl ?? undefined,
                startDate: startDate ? new Date(startDate) : undefined,
                endDate: endDate ? new Date(endDate) : undefined,
                isActive:
                    typeof isActive === "boolean" ? isActive : undefined,
            },
        });

        return res.json(popup);
    } catch (err) {
        console.error("UPDATE POPUP ERROR:", err);
        return res.status(500).json({
            error: "Server error",
        });
    }
};

/**
 * GET ALL POPUPS
 */
export const getAllPopups = async (req, res) => {
    try {
        const popups = await prisma.popup.findMany({
            orderBy: { createdAt: "desc" },
        });

        return res.json(popups);
    } catch (err) {
        console.error("GET POPUPS ERROR:", err);
        return res.status(500).json({
            message: "Failed to fetch popups",
        });
    }
};

/**
 * DELETE POPUP
 */
export const deletePopup = async (req, res) => {
    try {
        const id = req.params.id; // STRING ID

        await prisma.popup.delete({
            where: { id },
        });

        return res.json({ ok: true });
    } catch (err) {
        console.error("DELETE POPUP ERROR:", err);
        return res.status(500).json({
            message: "Failed to delete popup",
        });
    }
};
