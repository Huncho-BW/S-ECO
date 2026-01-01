import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import videoRouter from "./Router/video.js";
import productRouter from "./Router/image.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Make uploaded folders public
app.use("/uploadedVideo", express.static("uploadedVideo"));
app.use("/uploadedProductListed", express.static("uploadedProductListed"));

// Mount routers
app.use("/api/video", videoRouter);      // /api/video/
app.use("/api/product", productRouter);  // /api/product/

// Serve frontend
app.use(express.static(path.join(__dirname, "../dist")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = 8000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
