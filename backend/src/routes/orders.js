import express from "express";
import adminAuth from "../middlewares/auth.js";
import {
    createOrder,
    listOrders,
    getOrderById,
    updateOrder,
} from "../controllers/ordersController.js";

const router = express.Router();

console.log("🧭 orders route file loaded (src/routes/orders.js)");

// PUBLIC
router.post("/", createOrder);

// ADMIN (protected)
router.use(adminAuth);

router.get("/", listOrders);
router.get("/:id", getOrderById);
router.put("/:id", updateOrder);

export default router;
