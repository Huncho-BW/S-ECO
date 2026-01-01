import express from "express";
import multer from "multer";
import { uploadVideo, getAllVideos } from "../controllers/vdeoController.js";

const router = express.Router();

// Multer for videos
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploadedVideo"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/", upload.array("file"), uploadVideo);
router.get("/", getAllVideos);

export default router;
