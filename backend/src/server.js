import express from "express";
import cors from "cors";

import adminAuthRoutes from "./routes/admin.js";
import adminCategoriesRouter from "./routes/adminCategories.js";
import adminProductsRouter from "./routes/adminProducts.js";
import adminYoutubeLinksRoutes from "./routes/adminYoutubeLinks.js";
import adminPopupRoutes from "./routes/adminPopup.js";
import adminUploadRoutes from "./routes/adminUpload.js"

import productsRouter from "./routes/product.js";
import categoriesRouter from "./routes/categories.js";
import ordersRoutes from "./routes/orders.js";
import youtubeLinks from "./routes/youtubeLinks.js";
import popupRoutes from "./routes/popup.js";

const app = express();

app.use(cors());



/* ========== ROUTES THAT USE MULTER ========== */
app.use("/api/admin/categories", adminCategoriesRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/popups", adminPopupRoutes);
app.use("/api/admin/upload", adminUploadRoutes);

/* ========== JSON-ONLY ROUTES ========== */
app.use(express.json());

app.use("/api/auth/admin", adminAuthRoutes);
app.use("/api/admin/youtube-links", adminYoutubeLinksRoutes);

app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/orders", ordersRoutes);
app.use("/api/youtube-links", youtubeLinks);
app.use("/api/popups", popupRoutes);
app.use("/api/popups", popupRoutes);

app.get("/health", (req, res) => res.json({ ok: true }));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
