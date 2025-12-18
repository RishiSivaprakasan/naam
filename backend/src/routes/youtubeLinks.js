import { Router } from "express";
import { getPublicYoutubeLinks } from "../controllers/youtubeLinksController.js";

const router = Router();

router.get("/", getPublicYoutubeLinks);

export default router;
