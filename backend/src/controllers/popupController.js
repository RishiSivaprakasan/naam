import { prisma } from "../config/db.js";

export const getActivePopups = async (req, res) => {
    try {
        const popups = await prisma.popup.findMany({
            where: { isActive: true },
            orderBy: { createdAt: "desc" },
        });

        res.json(popups);
    } catch (e) {
        console.error("GET POPUPS ERROR:", e);
        res.status(500).json({ message: "Failed to fetch popups" });
    }
};
