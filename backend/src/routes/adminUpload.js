import express from "express";
import multer from "multer";
import { uploadPopupMedia } from "../controllers/uploadController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/popup-media", upload.single("mediaPrimary"), uploadPopupMedia);

export default router;
