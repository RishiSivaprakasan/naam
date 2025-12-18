import { Router } from "express";
import {
    getYoutubeLinks,
    createYoutubeLink,
    updateYoutubeLink,
    deleteYoutubeLink,
} from "../controllers/adminYoutubeLinksController.js";



const router = Router();

router.get("/", getYoutubeLinks);
router.post("/", createYoutubeLink);
router.put("/:id", updateYoutubeLink);
router.delete("/:id", deleteYoutubeLink);

export default router;
