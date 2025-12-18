import express from "express";
import auth from "../middlewares/auth.js";
import { adminLogin, getAdminMe } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/me", auth, getAdminMe);

export default router;
