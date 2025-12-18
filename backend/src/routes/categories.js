import express from "express";
import {
    getPublicCategories,
    getCategoryImage,
} from "../controllers/categoriesController.js";

const router = express.Router();

router.get("/", getPublicCategories);
router.get("/:id/image", getCategoryImage);

export default router;
