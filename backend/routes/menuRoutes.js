import express from "express";
import {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  deleteMenuItem,
  updateMenuItem,
  getMenuSummary
} from "../controllers/menuController.js";

import {
  authenticateToken,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes - anyone can view menu
router.get("/", getAllMenuItems);
router.get("/summary", getMenuSummary);
router.get("/:id", getMenuItemById);

// Protected routes - only admins can manage menu
router.post("/", authenticateToken, authorizeRoles("admin"), createMenuItem);
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteMenuItem);
router.put("/:id", authenticateToken, authorizeRoles("admin"), updateMenuItem);

export default router;