import express from "express";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";
import {
    getAdminCategories,
    createAdminCategory,
    updateAdminCategory,
    deleteAdminCategory,
} from "../controllers/adminCategoryController.js";

const router = express.Router();

router.get("/", auth, getAdminCategories);
router.post("/", auth, upload.single("image"), createAdminCategory);
router.put("/:id", auth, upload.single("image"), updateAdminCategory);
router.delete("/:id", auth, deleteAdminCategory);

export default router;
