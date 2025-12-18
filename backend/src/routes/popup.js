import express from "express";
import { getActivePopups } from "../controllers/popupController.js";

const router = express.Router();

router.get("/active", getActivePopups);

export default router;
