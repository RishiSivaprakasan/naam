import express from "express";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";
import {
    listAdminProducts,
    createAdminProduct,
    updateAdminProduct,
    deleteAdminProduct,
} from "../controllers/adminProductsController.js";

const router = express.Router();

router.get("/", auth, listAdminProducts);
router.post("/", auth, upload.single("image"), createAdminProduct);
router.put("/:id", auth, upload.single("image"), updateAdminProduct);
router.delete("/:id", auth, deleteAdminProduct);

export default router;
