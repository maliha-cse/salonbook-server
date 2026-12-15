
import express from "express";
import multer from "multer";
import { uploadImage } from "../controllers/imageUpload.controller.js";
import {
  verifyUser,
  verifyAdmin,
} from "../middleware/auth.middleware.js";
import { verifyJWT } from "../middleware/jwt.middleware.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

router.post(
  "/",
  verifyUser,
  verifyJWT,
  verifyAdmin,
  upload.single("image"),
  uploadImage
);

export default router;
