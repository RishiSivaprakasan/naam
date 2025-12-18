import express from "express";
import {
    listPublicProducts,
    getPublicProductBySlug,
    listFeaturedProducts,
    listTopSellingProducts,
    deprecatedProductImage,
} from "../controllers/productsController.js";

const router = express.Router();

/* PUBLIC LIST */
router.get("/", listPublicProducts);

/* FEATURED / BEST SELLERS */
router.get("/featured/top", listTopSellingProducts);

/* MANUAL FEATURED */
router.get("/featured", listFeaturedProducts);

/* DEPRECATED IMAGE */
router.get("/:id/image", deprecatedProductImage);

/* PRODUCT DETAIL (KEEP LAST) */
router.get("/:slug", getPublicProductBySlug);

export default router;
