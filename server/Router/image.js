import express from "express";
import multer from "multer";
import { uploadProduct, getAllProduct, getResizingProductImage } from "../controllers/imageController.js";

const router = express.Router();

// Multer for products
const storageImage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploadedProductListed"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const uploadProdcutList = multer({ storage: storageImage, 
   // TODO: Add file size limit to prevent huge uploads
  // limits: { fileSize: 5 * 1024 * 1024 } // example: 35MB max
 });

// Routes
router.post("/", uploadProdcutList.array("image"), uploadProduct);
// GET → fetch all products
router.get("/", getAllProduct);
// GET → fetch resized image on demand
router.get("/image/:filename", getResizingProductImage);


export default router;
