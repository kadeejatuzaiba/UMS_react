import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getAllUsers,isAdmin,deleteUser, updateUser } from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", protect, isAdmin, getAllUsers);
router.delete("/user/:id", protect, isAdmin, deleteUser);
router.put("/user/:id", protect, isAdmin, updateUser);

export default router;