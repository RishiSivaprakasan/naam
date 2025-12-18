import { prisma } from "../config/db.js";

export const getPublicYoutubeLinks = async (req, res) => {
    try {
        const videos = await prisma.youtubeLink.findMany({
            orderBy: { createdAt: "desc" },
        });

        res.json(videos);
    } catch (err) {
        res.status(500).json({ message: "Failed to load videos" });
    }
};
