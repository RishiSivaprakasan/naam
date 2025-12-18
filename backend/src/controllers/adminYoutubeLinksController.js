import { prisma } from "../config/db.js"
import { extractEmbedSrc } from "../utils/extractEmbedSrc.js"

export async function getYoutubeLinks(req, res) {
    const items = await prisma.youtubeLink.findMany({
        orderBy: { createdAt: "desc" },
    });
    res.json(items);
}

export async function createYoutubeLink(req, res) {
    const { title, iframe } = req.body;

    const embedSrc = extractEmbedSrc(iframe);
    if (!embedSrc) {
        return res.status(400).json({ message: "Invalid YouTube iframe embed code" });
    }

    try {
        const item = await prisma.youtubeLink.create({
            data: { title, embedSrc },
        });
        res.status(201).json(item);
    } catch (err) {
        if (err.code === "P2002") {
            return res.status(409).json({
                message: "This YouTube video already exists",
            });
        }
        throw err;
    }
}

export async function updateYoutubeLink(req, res) {
    const { id } = req.params;
    const { title, iframe } = req.body;

    const embedSrc = extractEmbedSrc(iframe);
    if (!embedSrc) {
        return res.status(400).json({ message: "Invalid YouTube iframe embed code" });
    }

    try {
        const item = await prisma.youtubeLink.update({
            where: { id },
            data: { title, embedSrc },
        });
        res.json(item);
    } catch (err) {
        if (err.code === "P2002") {
            return res.status(409).json({
                message: "This YouTube video already exists",
            });
        }
        throw err;
    }
}

export async function deleteYoutubeLink(req, res) {
    const { id } = req.params;

    await prisma.youtubeLink.delete({ where: { id } });
    res.status(204).end();
}
