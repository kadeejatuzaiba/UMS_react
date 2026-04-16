import express from "express";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { getMyProfile, updateProfile,uploadProfileImage } from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", protect, getMyProfile);
router.put("/profile", protect, updateProfile);
router.post("/upload", protect, upload.single("image"), uploadProfileImage);

export default router;