import express from "express";
import {
    createPopup,
    updatePopup,
    getAllPopups,
    deletePopup,
} from "../controllers/adminPopupController.js";

const router = express.Router();

router.post("/", createPopup);
router.put("/:id", updatePopup);
router.get("/", getAllPopups);
router.delete("/:id", deletePopup);

export default router;
